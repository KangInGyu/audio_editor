import { useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';

interface YouTubeConverterProps {
  onConversionStart: () => void;
  onConversionEnd: () => void;
  onError: (error: string) => void;
}

export default function YouTubeConverter({
  onConversionStart,
  onConversionEnd,
  onError,
}: YouTubeConverterProps) {
  const { t } = useLanguage();
  const [url, setUrl] = useState('');
  const [isConverting, setIsConverting] = useState(false);
  const [progress, setProgress] = useState('');
  const [downloadProgress, setDownloadProgress] = useState(0);

  const isValidYouTubeUrl = (url: string) => {
    const youtubeRegex = /^(https?:\/\/)?(www\.)?(youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/|youtube\.com\/v\/)/;
    return youtubeRegex.test(url);
  };

  const handleConvert = async () => {
    if (!url.trim()) {
      onError(t.enterYoutubeUrl);
      return;
    }

    if (!isValidYouTubeUrl(url)) {
      onError(t.validYoutubeUrl);
      return;
    }

    try {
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
        body: JSON.stringify({ url: url.trim() }),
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
      let filename = 'converted.mp3';
      if (contentDisposition) {
        const filenameMatch = contentDisposition.match(/filename="(.+)"/);
        if (filenameMatch) {
          filename = filenameMatch[1];
        }
      }

      const blob = await response.blob();
      const downloadUrl = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = downloadUrl;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(downloadUrl);
      document.body.removeChild(a);

      setProgress(t.completed);
      setDownloadProgress(100);
      setUrl('');

      // Clear success message after a delay
      setTimeout(() => {
        setProgress('');
        setDownloadProgress(0);
      }, 2000);

    } catch (error) {
      console.error('YouTube conversion error:', error);
      const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred';
      onError(errorMessage);
      setProgress('');
      setDownloadProgress(0);
    } finally {
      setIsConverting(false);
      onConversionEnd();
    }
  };

  // Check if we're in production (Vercel)
  const isProduction = process.env.NODE_ENV === 'production';

  return (
    <div className="space-y-6">
      {/* Vercel Limitation Warning */}
      {isProduction && (
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
          <div className="flex items-start space-x-3">
            <div className="text-yellow-500 text-xl">⚠️</div>
            <div>
              <h4 className="font-medium text-yellow-800 mb-2">Service Temporarily Unavailable</h4>
              <p className="text-sm text-yellow-700 mb-3">
                YouTube to MP3 conversion is currently unavailable on this hosted version due to platform limitations.
              </p>
              <div className="text-sm text-yellow-700">
                <strong>Alternative solutions:</strong>
                <ul className="list-disc list-inside mt-1 space-y-1">
                  <li>Use desktop applications like <code className="bg-yellow-100 px-1 rounded">yt-dlp</code></li>
                  <li>Use browser extensions for YouTube downloading</li>
                  <li>Try other file conversion features available on this site</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          {t.youtubeUrl}
        </label>
        <input
          type="text"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder={t.youtubePlaceholder}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-100"
          disabled={isConverting || isProduction}
        />
      </div>

      {/* Progress Section */}
      {isConverting && (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="flex items-center space-x-3 mb-3">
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
              {Math.round(downloadProgress)}% 완료
            </div>
          )}
        </div>
      )}

      <button
        onClick={handleConvert}
        disabled={isConverting || !url.trim() || isProduction}
        className="w-full px-6 py-3 text-white font-medium bg-blue-500 rounded-lg hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
      >
        {isProduction ? (
          'Service Unavailable on Vercel'
        ) : isConverting ? (
          <span className="flex items-center justify-center space-x-2">
            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
            <span>{t.converting}</span>
          </span>
        ) : (
          t.convertToMp3
        )}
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
  );
}