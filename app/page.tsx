'use client';

import { useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import Header from '@/components/Header';
import FeatureCard from '@/components/FeatureCard';
import FileUpload from '@/components/FileUpload';
import ConversionOptions from '@/components/ConversionOptions';
import YouTubeConverter from '@/components/YouTubeConverter';
import AdSense from '@/components/ads/AdSense';

export default function Home() {
  const { t } = useLanguage();
  const [conversionType, setConversionType] = useState('youtube');
  const [targetFormat, setTargetFormat] = useState('pdf');
  const [jsonInput, setJsonInput] = useState('');
  const [jsonInputFormat, setJsonInputFormat] = useState('json');
  const [jsonTargetFormat, setJsonTargetFormat] = useState('xml');
  const [jsonResult, setJsonResult] = useState('');
  const [audioNoiseReduction, setAudioNoiseReduction] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  const handleConversionTypeChange = (newType: string) => {
    setConversionType(newType);
    setErrorMessage(''); // Clear error when switching
    setSuccessMessage('');
    // Set appropriate default target format
    if (newType === 'document') {
      setTargetFormat('pdf');
    } else if (newType === 'audio') {
      setTargetFormat('mp3');
    }
  };

  const showError = (message: string) => {
    setErrorMessage(message);
    setSuccessMessage('');
    setTimeout(() => setErrorMessage(''), 5000); // Auto-clear after 5 seconds
  };

  const showSuccess = (message: string) => {
    setSuccessMessage(message);
    setErrorMessage('');
    setTimeout(() => setSuccessMessage(''), 3000); // Auto-clear after 3 seconds
  };

  const features = [
    {
      id: 'youtube',
      title: t.youtubeToMp3,
      description: t.youtubeDescription,
      icon: '🎵'
    },
    {
      id: 'document',
      title: t.documentConversion,
      description: t.documentDescription,
      icon: '📄'
    },
    {
      id: 'audio',
      title: t.audioConversion,
      description: t.audioDescription,
      icon: '🎧'
    },
    {
      id: 'json',
      title: t.jsonConversion,
      description: t.jsonDescription,
      icon: '⚙️'
    }
  ];

  const handleFileSelect = async (file: File) => {
    try {
      const formData = new FormData();
      formData.append('file', file);
      formData.append('targetFormat', targetFormat);

      if (conversionType === 'audio') {
        formData.append('noiseReduction', audioNoiseReduction.toString());
      }

      const apiEndpoint = conversionType === 'audio' ? '/api/audio-convert' : '/api/document-convert';
      const response = await fetch(apiEndpoint, {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || `Failed to convert ${conversionType}`);
      }

      const blob = await response.blob();
      const downloadUrl = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = downloadUrl;
      a.download = `converted.${targetFormat}`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(downloadUrl);
      document.body.removeChild(a);
    } catch (error) {
      alert(error instanceof Error ? error.message : `Failed to convert ${conversionType}`);
    }
  };

  const handleJsonConvert = async () => {
    try {
      const response = await fetch('/api/json-convert', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          inputData: jsonInput,
          inputFormat: jsonInputFormat,
          targetFormat: jsonTargetFormat,
        }),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || 'Failed to convert data');
      }

      const result = await response.json();
      setJsonResult(result.convertedData);
    } catch (error) {
      alert(error instanceof Error ? error.message : 'Failed to convert data');
    }
  };

  const getFormatOptions = () => {
    switch (conversionType) {
      case 'document':
        return [
          { value: 'pdf', label: 'PDF' },
          { value: 'docx', label: 'Word Document' },
          { value: 'html', label: 'HTML' },
          { value: 'txt', label: 'Plain Text' },
        ];
      case 'audio':
        return [
          { value: 'mp3', label: 'MP3' },
          { value: 'wav', label: 'WAV' },
          { value: 'ogg', label: 'OGG' },
          { value: 'aac', label: 'AAC' },
        ];
      default:
        return [];
    }
  };

  const renderConversionInterface = () => {
    switch (conversionType) {
      case 'youtube':
        return (
          <YouTubeConverter
            onConversionStart={() => {
              setErrorMessage('');
              setSuccessMessage('');
            }}
            onConversionEnd={() => {
              showSuccess('Conversion completed successfully!');
            }}
            onError={showError}
          />
        );

      case 'document':
        return (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Target Format</label>
              <ConversionOptions
                options={getFormatOptions()}
                selected={targetFormat}
                onChange={setTargetFormat}
              />
            </div>
            <FileUpload
              onFileSelect={handleFileSelect}
              acceptedTypes=".pdf,.docx,.doc,.txt,.html,.md"
            />
          </div>
        );

      case 'audio':
        return (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Target Format</label>
              <ConversionOptions
                options={getFormatOptions()}
                selected={targetFormat}
                onChange={setTargetFormat}
              />
            </div>
            <div className="flex items-center">
              <input
                id="noise-reduction"
                type="checkbox"
                checked={audioNoiseReduction}
                onChange={(e) => setAudioNoiseReduction(e.target.checked)}
                className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
              />
              <label htmlFor="noise-reduction" className="ml-2 block text-sm text-gray-900">
                Apply noise reduction
              </label>
            </div>
            <FileUpload
              onFileSelect={handleFileSelect}
              acceptedTypes=".mp3,.wav,.ogg,.aac,.m4a,.flac"
            />
          </div>
        );

      case 'json':
        return (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Input Format</label>
                <ConversionOptions
                  options={[
                    { value: 'json', label: 'JSON' },
                    { value: 'xml', label: 'XML' },
                    { value: 'yaml', label: 'YAML' },
                  ]}
                  selected={jsonInputFormat}
                  onChange={setJsonInputFormat}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Target Format</label>
                <ConversionOptions
                  options={[
                    { value: 'json', label: 'JSON' },
                    { value: 'xml', label: 'XML' },
                    { value: 'yaml', label: 'YAML' },
                  ]}
                  selected={jsonTargetFormat}
                  onChange={setJsonTargetFormat}
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Input Data</label>
              <textarea
                value={jsonInput}
                onChange={(e) => setJsonInput(e.target.value)}
                placeholder="Paste your data here"
                className="w-full h-64 px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <button
              onClick={handleJsonConvert}
              disabled={!jsonInput.trim()}
              className="w-full px-4 py-2 text-white bg-blue-500 rounded-md hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Convert
            </button>
            {jsonResult && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Result</label>
                <div className="relative">
                  <textarea
                    value={jsonResult}
                    readOnly
                    className="w-full h-64 px-4 py-2 border border-gray-300 rounded-md bg-gray-50 focus:outline-none"
                  />
                  <button
                    onClick={() => navigator.clipboard.writeText(jsonResult)}
                    className="absolute top-2 right-2 px-3 py-1 text-xs bg-blue-500 text-white rounded hover:bg-blue-600"
                  >
                    Copy
                  </button>
                </div>
              </div>
            )}
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header activeSection={conversionType} onSectionChange={handleConversionTypeChange} />

      <main className="py-8">
        <div className="max-w-6xl mx-auto px-4">

          {/* Hero Section */}
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              {t.heroTitle}
            </h1>
            <p className="text-xl text-gray-600 mb-8">
              {t.heroSubtitle}
            </p>

            {/* Ad Space */}
            <div className="mb-8">
              <AdSense
                client="YOUR_ADSENSE_CLIENT_ID"
                slot="YOUR_AD_SLOT_ID"
                style={{ display: 'block' }}
                format="auto"
                responsive="true"
              />
            </div>
          </div>

          {/* Feature Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {features.map((feature) => (
              <FeatureCard
                key={feature.id}
                title={feature.title}
                description={feature.description}
                icon={feature.icon}
                isActive={conversionType === feature.id}
                onClick={() => handleConversionTypeChange(feature.id)}
              />
            ))}
          </div>

          {/* Conversion Interface */}
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <div className="mb-6">
              <h2 className="text-2xl font-semibold text-gray-900 mb-2">
                {features.find(f => f.id === conversionType)?.title}
              </h2>
              <p className="text-gray-600">
                {features.find(f => f.id === conversionType)?.description}
              </p>
            </div>

            {/* Error Message */}
            {errorMessage && (
              <div className="mb-6 bg-red-50 border border-red-200 rounded-lg p-4">
                <div className="flex items-center">
                  <div className="text-red-500 mr-3">❌</div>
                  <div className="text-red-700">{errorMessage}</div>
                  <button
                    onClick={() => setErrorMessage('')}
                    className="ml-auto text-red-500 hover:text-red-700"
                  >
                    ✕
                  </button>
                </div>
              </div>
            )}

            {/* Success Message */}
            {successMessage && (
              <div className="mb-6 bg-green-50 border border-green-200 rounded-lg p-4">
                <div className="flex items-center">
                  <div className="text-green-500 mr-3">✅</div>
                  <div className="text-green-700">{successMessage}</div>
                  <button
                    onClick={() => setSuccessMessage('')}
                    className="ml-auto text-green-500 hover:text-green-700"
                  >
                    ✕
                  </button>
                </div>
              </div>
            )}

            {renderConversionInterface()}
          </div>

          {/* Bottom Ad */}
          <div className="mt-12">
            <AdSense
              client="YOUR_ADSENSE_CLIENT_ID"
              slot="YOUR_AD_SLOT_ID"
              style={{ display: 'block' }}
              format="auto"
              responsive="true"
            />
          </div>

          {/* Features Info */}
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-3xl mb-4">🚀</div>
              <h3 className="text-lg font-semibold mb-2">{t.fastConversion}</h3>
              <p className="text-gray-600">{t.fastConversionDesc}</p>
            </div>
            <div className="text-center">
              <div className="text-3xl mb-4">🔒</div>
              <h3 className="text-lg font-semibold mb-2">{t.privacy}</h3>
              <p className="text-gray-600">{t.privacyDesc}</p>
            </div>
            <div className="text-center">
              <div className="text-3xl mb-4">💝</div>
              <h3 className="text-lg font-semibold mb-2">{t.free}</h3>
              <p className="text-gray-600">{t.freeDesc}</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
