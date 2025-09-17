import { useState, useRef, useCallback, useEffect } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import AudioQualitySettings from './AudioQualitySettings';

interface YouTubeConverterProps {
  onConversionStart: () => void;
  onConversionEnd: () => void;
  onError: (error: string) => void;
  onSuccess: (message: string) => void;
}

type ConversionStep = 'input' | 'loading' | 'waveform' | 'settings' | 'processing' | 'complete';

export default function YouTubeConverter({
  onConversionStart,
  onConversionEnd,
  onError,
  onSuccess,
}: YouTubeConverterProps) {
  const { t } = useLanguage();
  const [url, setUrl] = useState('');
  const [step, setStep] = useState<ConversionStep>('input');
  const [isConverting, setIsConverting] = useState(false);
  const [progress, setProgress] = useState('');
  const [downloadProgress, setDownloadProgress] = useState(0);
  const [downloadUrl, setDownloadUrl] = useState<string | null>(null);
  const [fileName, setFileName] = useState<string>('');

  // Audio quality settings
  const [sampleRate, setSampleRate] = useState('auto');
  const [bitRate, setBitRate] = useState('auto');
  const [bitDepth, setBitDepth] = useState('auto');
  const [channels, setChannels] = useState('auto');

  // Advanced noise reduction settings
  const [noiseReductionType, setNoiseReductionType] = useState('none');
  const [noiseReductionIntensity, setNoiseReductionIntensity] = useState('medium');

  // Audio processing states
  const [audioBuffer, setAudioBuffer] = useState<AudioBuffer | null>(null);
  const [waveformData, setWaveformData] = useState<number[]>([]);
  const [startTime, setStartTime] = useState(0);
  const [endTime, setEndTime] = useState(0);
  const [volume, setVolume] = useState(100);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);

  // Audio context and refs
  const [audioContext, setAudioContext] = useState<AudioContext | null>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const audioSourceRef = useRef<AudioBufferSourceNode | null>(null);
  const gainNodeRef = useRef<GainNode | null>(null);

  const isValidYouTubeUrl = (url: string) => {
    const youtubeRegex = /^(https?:\/\/)?(www\.)?(youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/|youtube\.com\/v\/)/;
    return youtubeRegex.test(url);
  };

  const handleUrlSubmit = async () => {
    if (!url.trim()) {
      onError(t.enterYoutubeUrl);
      return;
    }

    if (!isValidYouTubeUrl(url)) {
      onError(t.validYoutubeUrl);
      return;
    }

    setStep('loading');
    setProgress(t.extractingYoutubeAudio || 'Extracting YouTube audio...');
    setDownloadProgress(20);

    try {
      // Get audio data from YouTube
      const response = await fetch('/api/youtube-audio', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ url: url.trim() }),
      });

      if (!response.ok) {
        throw new Error(t.youtubeExtractionFailed);
      }

      setDownloadProgress(60);
      setProgress(t.loadingAudioData);

      const audioBlob = await response.blob();
      const audioBuffer = await loadAudioFromBlob(audioBlob);

      setAudioBuffer(audioBuffer);
      setStartTime(0);
      setEndTime(audioBuffer.duration);

      setDownloadProgress(100);
      setProgress(t.completed);

      // Generate waveform
      generateWaveform(audioBuffer);

      setTimeout(() => {
        setStep('waveform');
        setProgress('');
        setDownloadProgress(0);
      }, 500);

    } catch (error) {
      console.error('YouTube audio extraction error:', error);
      onError(error instanceof Error ? error.message : t.youtubeExtractionError);
      setStep('input');
      setProgress('');
      setDownloadProgress(0);
    }
  };

  const handleConvert = async () => {
    try {
      setStep('processing');
      setIsConverting(true);
      setProgress(t.processing);
      setDownloadProgress(0);
      onConversionStart();

      // Simulate progress for better UX
      const progressInterval = setInterval(() => {
        setDownloadProgress(prev => {
          if (prev < 85) return prev + Math.random() * 15;
          return prev;
        });
      }, 500);

      setProgress(t.gettingVideoInfo);

      const response = await fetch('/api/youtube-mp3', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          url: url.trim(),
          sampleRate,
          bitRate,
          bitDepth,
          channels,
          noiseReductionType,
          noiseReductionIntensity,
          startTime,
          endTime,
          volume: volume / 100
        }),
      });

      clearInterval(progressInterval);

      if (!response.ok) {
        const errorText = await response.text();
        let errorMessage;
        try {
          const errorJson = JSON.parse(errorText);
          errorMessage = errorJson.error || 'Failed to convert video';
        } catch {
          errorMessage = `서버 오류 (${response.status}): ${response.statusText}`;
        }
        throw new Error(errorMessage);
      }

      setProgress(t.downloadingMp3);
      setDownloadProgress(95);

      // Get filename from response headers if available
      const contentDisposition = response.headers.get('Content-Disposition');
      let filename = 'youtube_converted.mp3';
      if (contentDisposition) {
        const filenameMatch = contentDisposition.match(/filename[*]?=['"]?([^'";]+)['"]?/i);
        if (filenameMatch) {
          filename = filenameMatch[1].replace(/['"]/g, '');
        }
      }

      // Check if response has content
      const blob = await response.blob();
      console.log('Downloaded blob size:', blob.size);

      if (blob.size === 0) {
        throw new Error('Downloaded file is empty');
      }

      // Force download immediately
      const downloadUrl = window.URL.createObjectURL(blob);

      // Create and trigger download
      const a = document.createElement('a');
      a.href = downloadUrl;
      a.download = filename;
      a.style.display = 'none';

      // Add to DOM to ensure it works in all browsers
      document.body.appendChild(a);

      // Simulate user interaction to bypass browser security
      const event = new MouseEvent('click', {
        view: window,
        bubbles: true,
        cancelable: true,
      });

      a.dispatchEvent(event);

      // Alternative methods for stubborn browsers
      setTimeout(() => {
        if (a.click) {
          a.click();
        } else if (a.dispatchEvent) {
          a.dispatchEvent(event);
        } else {
          // Last resort
          window.location.href = downloadUrl;
        }
      }, 10);

      // Clean up after delay to ensure download starts
      setTimeout(() => {
        try {
          window.URL.revokeObjectURL(downloadUrl);
          if (document.body.contains(a)) {
            document.body.removeChild(a);
          }
        } catch (e) {
          console.warn('Cleanup error:', e);
        }
      }, 1000);

      setProgress(t.completed);
      setDownloadProgress(100);
      setStep('complete');
      setDownloadUrl(downloadUrl);
      setFileName(filename);

    } catch (error) {
      console.error('YouTube conversion error:', error);
      const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred';
      onError(errorMessage);
      setProgress('');
      setDownloadProgress(0);
      setStep('settings');
    } finally {
      setIsConverting(false);
      onConversionEnd();
    }
  };

  const loadAudioFromBlob = async (blob: Blob): Promise<AudioBuffer> => {
    const context = new (window.AudioContext || (window as any).webkitAudioContext)();
    setAudioContext(context);

    const arrayBuffer = await blob.arrayBuffer();
    const audioBuffer = await context.decodeAudioData(arrayBuffer);
    return audioBuffer;
  };

  const generateWaveform = (buffer: AudioBuffer) => {
    const data = buffer.getChannelData(0);
    const samples = 200; // Simplified waveform
    const blockSize = Math.floor(data.length / samples);
    const filteredData = [];

    for (let i = 0; i < samples; i++) {
      let sum = 0;
      for (let j = 0; j < blockSize; j++) {
        sum += Math.abs(data[i * blockSize + j]);
      }
      filteredData.push(sum / blockSize);
    }

    setWaveformData(filteredData);
  };

  const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const drawWaveform = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas || !waveformData.length) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const { width, height } = canvas;
    ctx.clearRect(0, 0, width, height);

    const barWidth = width / waveformData.length;
    const maxHeight = height * 0.8;

    waveformData.forEach((value, index) => {
      const barHeight = value * maxHeight;
      const x = index * barWidth;
      const y = (height - barHeight) / 2;

      const timeAtPoint = (index / waveformData.length) * (audioBuffer?.duration || 0);

      if (timeAtPoint >= startTime && timeAtPoint <= endTime) {
        ctx.fillStyle = '#22C55E'; // Bright green for selected range
      } else {
        ctx.fillStyle = '#6B7280'; // Medium gray for unselected
      }

      ctx.fillRect(x, y, barWidth - 1, barHeight);
    });

    // Draw current time indicator
    if (isPlaying && audioBuffer) {
      const playPosition = (currentTime / audioBuffer.duration) * width;
      ctx.strokeStyle = '#EF4444';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(playPosition, 0);
      ctx.lineTo(playPosition, height);
      ctx.stroke();
    }
  }, [waveformData, startTime, endTime, isPlaying, currentTime, audioBuffer]);

  const handleWaveformClick = (event: React.MouseEvent<HTMLCanvasElement>) => {
    if (!audioBuffer || !canvasRef.current) return;

    const rect = canvasRef.current.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const clickTime = (x / rect.width) * audioBuffer.duration;

    if (event.shiftKey) {
      // Shift+click sets end time
      if (clickTime > startTime + 0.1) {
        setEndTime(clickTime);
      }
    } else {
      // Regular click sets start time
      if (clickTime < endTime - 0.1) {
        setStartTime(clickTime);
      }
    }
    drawWaveform();
  };

  const togglePlayPause = () => {
    if (!audioBuffer || !audioContext) return;

    if (isPlaying) {
      // Pause
      if (audioSourceRef.current) {
        audioSourceRef.current.stop();
        audioSourceRef.current = null;
      }
      setIsPlaying(false);
    } else {
      // Play
      playAudio();
    }
  };

  const playAudio = () => {
    if (!audioBuffer || !audioContext) return;

    // Stop current playback if any
    if (audioSourceRef.current) {
      audioSourceRef.current.stop();
    }

    // Create new audio source
    const source = audioContext.createBufferSource();
    const gainNode = audioContext.createGain();

    source.buffer = audioBuffer;
    gainNode.gain.value = volume / 100;

    source.connect(gainNode);
    gainNode.connect(audioContext.destination);

    audioSourceRef.current = source;
    gainNodeRef.current = gainNode;

    // Start playback from selected start time
    const playDuration = endTime - startTime;
    source.start(0, startTime, playDuration);
    setIsPlaying(true);
    setCurrentTime(startTime);

    // Update current time during playback
    const startTimeStamp = audioContext.currentTime;
    const updateTime = () => {
      if (isPlaying && audioSourceRef.current) {
        const elapsed = audioContext.currentTime - startTimeStamp;
        const newCurrentTime = startTime + elapsed;

        if (newCurrentTime <= endTime) {
          setCurrentTime(newCurrentTime);
          requestAnimationFrame(updateTime);
        } else {
          setIsPlaying(false);
          setCurrentTime(startTime);
          audioSourceRef.current = null;
        }
      }
    };

    source.onended = () => {
      setIsPlaying(false);
      setCurrentTime(startTime);
      audioSourceRef.current = null;
    };

    requestAnimationFrame(updateTime);
  };

  // Update volume when volume slider changes
  useEffect(() => {
    if (gainNodeRef.current) {
      gainNodeRef.current.gain.value = volume / 100;
    }
  }, [volume]);

  const resetConverter = () => {
    setStep('input');
    setUrl('');
    setDownloadUrl(null);
    setFileName('');
    setProgress('');
    setDownloadProgress(0);
    setIsConverting(false);
    setAudioBuffer(null);
    setWaveformData([]);
    setStartTime(0);
    setEndTime(0);
    setCurrentTime(0);
    setIsPlaying(false);
  };

  useEffect(() => {
    if (step === 'waveform' && waveformData.length > 0) {
      drawWaveform();
    }
  }, [drawWaveform, step, waveformData]);

  return (
    <div className="space-y-6">
      {/* Step Indicator */}
      <div className="flex items-center justify-center space-x-4 mb-8">
        {['input', 'loading', 'waveform', 'settings', 'processing', 'complete'].map((stepName, index) => (
          <div key={stepName} className="flex items-center">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
              step === stepName ? 'bg-blue-500 text-white' :
              ['input', 'loading', 'waveform', 'settings', 'processing', 'complete'].indexOf(step) > index ? 'bg-green-500 text-white' : 'bg-gray-200 text-gray-600'
            }`}>
              {index + 1}
            </div>
            {index < 5 && (
              <div className={`w-12 h-1 mx-2 ${
                ['input', 'loading', 'waveform', 'settings', 'processing', 'complete'].indexOf(step) > index ? 'bg-green-500' : 'bg-gray-200'
              }`} />
            )}
          </div>
        ))}
      </div>

      {/* Input Step */}
      {step === 'input' && (
        <div className="space-y-6">
          <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
            <div className="text-4xl mb-4">📺</div>
            <div className="text-lg font-medium text-gray-700 mb-2">
              YouTube to MP3 Converter
            </div>
            <div className="text-sm text-gray-500 mb-4">
              Enter a YouTube URL to convert to MP3
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {t.youtubeUrl}
            </label>
            <input
              type="text"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder={t.youtubePlaceholder}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <button
            onClick={handleUrlSubmit}
            disabled={!url.trim()}
            className="w-full px-6 py-3 text-white font-medium bg-blue-500 rounded-lg hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
{t.nextAudioLoading || "Next: Audio Loading"}
          </button>

          {/* Instructions */}
          <div className="bg-gray-50 rounded-lg p-4">
            <h4 className="font-medium text-gray-900 mb-2">{t.instructionsTitle}</h4>
            <ol className="text-sm text-gray-600 space-y-1">
              <li>{t.step1}</li>
              <li>{t.step2}</li>
              <li>{t.step3}</li>
              <li>{t.step4}</li>
            </ol>
          </div>
        </div>
      )}

      {/* Loading Step */}
      {step === 'loading' && (
        <div className="text-center py-8">
          <div className="text-2xl mb-4">🔄</div>
          <div className="text-lg font-medium text-gray-700 mb-4">
            {t.youtubeAudioLoading}
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2 mb-4">
            <div
              className="bg-blue-500 h-2 rounded-full transition-all duration-300"
              style={{ width: `${downloadProgress}%` }}
            />
          </div>
          <div className="text-sm text-gray-600">{progress}</div>
        </div>
      )}

      {/* Waveform Display Step */}
      {step === 'waveform' && (
        <div className="space-y-6">
          <div className="text-center">
            <h3 className="text-lg font-medium text-gray-700 mb-2">
              {t.audioWaveformSelection}
            </h3>
            <p className="text-sm text-gray-600 mb-4">
              {t.waveformInstructions}
            </p>
          </div>

          <div className="bg-gray-50 rounded-lg p-6 space-y-6">
            {/* Waveform with Volume Control */}
            <div className="flex space-x-4">
              {/* Waveform Canvas */}
              <div className="flex-1 bg-white rounded-lg p-4 border-2 border-gray-200">
                <canvas
                  ref={canvasRef}
                  width={800}
                  height={150}
                  onClick={handleWaveformClick}
                  className="w-full h-24 rounded cursor-pointer"
                  style={{ backgroundColor: '#FAFAFA' }}
                />
              </div>

              {/* Vertical Volume Control */}
              <div className="flex flex-col items-center justify-center space-y-3 bg-white rounded-lg p-4 border-2 border-gray-200">
                <div className="text-xs font-medium text-gray-700">
                  🔊 {Math.round(volume)}%
                </div>
                <input
                  type="range"
                  min="0"
                  max="200"
                  value={volume}
                  onChange={(e) => setVolume(parseInt(e.target.value))}
                  className="slider-thumb h-32 -rotate-90"
                  style={{
                    writing: 'vertical-lr',
                    width: '120px',
                    transformOrigin: 'center'
                  }}
                />
              </div>
            </div>

            {/* Range Selection */}
            <div className="space-y-4">
              <label className="block text-sm font-medium text-gray-700">
                ⏱️ {t.selectedRange}: {formatTime(startTime)} - {formatTime(endTime)} ({t.duration}: {formatTime(endTime - startTime)})
              </label>

              {/* Improved Dual Range Slider */}
              <div className="range-slider-container" style={{ width: '800px' }}>
                <div className="slider-track">
                  {/* Progress bar showing selected range */}
                  <div
                    className="progress transition-all duration-200"
                    style={{
                      left: `${audioBuffer ? (startTime / audioBuffer.duration) * 100 : 0}%`,
                      width: `${audioBuffer ? ((endTime - startTime) / audioBuffer.duration) * 100 : 0}%`
                    }}
                  />
                </div>

                {/* Start time handle */}
                <div
                  className="handle"
                  style={{
                    left: `${audioBuffer ? (startTime / audioBuffer.duration) * 100 : 0}%`,
                    zIndex: 3
                  }}
                />

                {/* End time handle */}
                <div
                  className="handle"
                  style={{
                    left: `${audioBuffer ? (endTime / audioBuffer.duration) * 100 : 0}%`,
                    zIndex: 3
                  }}
                />

                {/* Start time input */}
                <input
                  type="range"
                  min="0"
                  max={audioBuffer ? audioBuffer.duration : 0}
                  step="0.1"
                  value={startTime}
                  onChange={(e) => {
                    const newStart = parseFloat(e.target.value);
                    if (newStart < endTime - 0.1) {
                      setStartTime(newStart);
                      drawWaveform();
                    }
                  }}
                  className="range-input"
                  style={{ zIndex: 2 }}
                />

                {/* End time input */}
                <input
                  type="range"
                  min="0"
                  max={audioBuffer ? audioBuffer.duration : 0}
                  step="0.1"
                  value={endTime}
                  onChange={(e) => {
                    const newEnd = parseFloat(e.target.value);
                    if (newEnd > startTime + 0.1) {
                      setEndTime(newEnd);
                      drawWaveform();
                    }
                  }}
                  className="range-input"
                  style={{ zIndex: 1 }}
                />
              </div>
              <div className="flex justify-between text-xs text-blue-600 mt-1" style={{ width: '800px' }}>
                <span>{t.start}: {formatTime(startTime)}</span>
                <span>{t.end}: {formatTime(endTime)}</span>
              </div>

              {/* Audio Preview Controls */}
              <div className="flex items-center justify-center space-x-4 mt-6 p-4 bg-white rounded-lg border-2 border-gray-200">
                <button
                  onClick={togglePlayPause}
                  disabled={!audioBuffer}
                  className="flex items-center justify-center w-12 h-12 bg-blue-500 text-white rounded-full hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  {isPlaying ? (
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                      <rect x="6" y="4" width="4" height="16" />
                      <rect x="14" y="4" width="4" height="16" />
                    </svg>
                  ) : (
                    <svg className="w-6 h-6 ml-1" fill="currentColor" viewBox="0 0 24 24">
                      <polygon points="5,3 19,12 5,21" />
                    </svg>
                  )}
                </button>

                <div className="flex flex-col items-center">
                  <div className="text-sm font-medium text-gray-700">
                    {isPlaying ? `${t.playing || "Playing"}` : `${t.preview || "Preview"}`}
                  </div>
                  <div className="text-xs text-gray-500">
                    {formatTime(currentTime)} / {formatTime(endTime - startTime)}
                  </div>
                </div>

                <div className="text-xs text-gray-600 bg-gray-50 px-3 py-2 rounded">
                  💡 {t.previewInstructions || "Click play to preview selected audio range"}
                </div>
              </div>
            </div>
          </div>

          <div className="flex space-x-3">
            <button
              onClick={() => setStep('input')}
              className="flex-1 px-6 py-3 text-gray-700 font-medium bg-gray-200 rounded-lg hover:bg-gray-300 transition-colors"
            >
              ← {t.back}
            </button>
            <button
              onClick={() => setStep('settings')}
              className="flex-1 px-6 py-3 text-white font-medium bg-blue-500 rounded-lg hover:bg-blue-600 transition-colors"
            >
              {t.nextSettings}
            </button>
          </div>
        </div>
      )}

      {/* Settings Step */}
      {step === 'settings' && (
        <div className="space-y-6">
          <div className="bg-blue-50 rounded-lg p-4">
            <div className="text-lg font-medium text-blue-800 mb-2">
              🔧 Audio Quality Settings
            </div>
            <div className="text-sm text-blue-600">
              URL: {url}
            </div>
          </div>

          {/* Audio Quality Settings */}
          <AudioQualitySettings
            sampleRate={sampleRate}
            setSampleRate={setSampleRate}
            bitRate={bitRate}
            setBitRate={setBitRate}
            bitDepth={bitDepth}
            setBitDepth={setBitDepth}
            channels={channels}
            setChannels={setChannels}
            targetFormat="mp3"
            noiseReductionType={noiseReductionType}
            setNoiseReductionType={setNoiseReductionType}
            noiseReductionIntensity={noiseReductionIntensity}
            setNoiseReductionIntensity={setNoiseReductionIntensity}
          />

          <div className="flex space-x-3">
            <button
              onClick={() => setStep('waveform')}
              className="flex-1 px-6 py-3 text-gray-700 font-medium bg-gray-200 rounded-lg hover:bg-gray-300 transition-colors"
            >
              ← {t.back}
            </button>
            <button
              onClick={handleConvert}
              className="flex-1 px-6 py-3 text-white font-medium bg-blue-500 rounded-lg hover:bg-blue-600 transition-colors"
            >
              Convert to MP3
            </button>
          </div>
        </div>
      )}

      {/* Processing Step */}
      {step === 'processing' && (
        <div className="text-center py-8">
          <div className="text-2xl mb-4">🔄</div>
          <div className="text-lg font-medium text-gray-700 mb-4">
            Converting YouTube video to MP3...
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <div className="flex items-center justify-center space-x-3 mb-3">
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-blue-500"></div>
              <span className="text-blue-700 font-medium">{progress}</span>
            </div>

            {downloadProgress > 0 && (
              <div className="w-full bg-blue-200 rounded-full h-2">
                <div
                  className="bg-blue-500 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${downloadProgress}%` }}
                ></div>
              </div>
            )}

            {downloadProgress > 0 && (
              <div className="text-sm text-blue-600 mt-2 text-center">
                {Math.round(downloadProgress)}{t.percentComplete}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Complete Step */}
      {step === 'complete' && (
        <div className="text-center py-8">
          <div className="text-2xl mb-4">✅</div>
          <div className="text-lg font-medium text-gray-700 mb-4">
            Conversion Complete!
          </div>

          <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6">
            <div className="text-green-700 font-medium mb-2">
              🎵 {fileName || 'youtube_converted.mp3'}
            </div>
            <div className="text-sm text-green-600">
              Your MP3 file has been downloaded automatically
            </div>
          </div>

          <div className="flex space-x-3">
            <button
              onClick={resetConverter}
              className="flex-1 px-6 py-3 text-white font-medium bg-blue-500 rounded-lg hover:bg-blue-600 transition-colors"
            >
              Convert Another Video
            </button>
          </div>
        </div>
      )}
    </div>
  );
}