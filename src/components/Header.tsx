'use client';

import { useLanguage } from '@/contexts/LanguageContext';
import LanguageSelector from './LanguageSelector';

interface HeaderProps {
  activeSection: string;
  onSectionChange: (section: string) => void;
}

export default function Header({ activeSection, onSectionChange }: HeaderProps) {
  const { t } = useLanguage();

  const menuItems = [
    { id: 'youtube', label: t.youtubeToMp3, icon: '🎵' },
    { id: 'document', label: t.documentConversion, icon: '📄' },
    { id: 'audio', label: t.audioConversion, icon: '🎧' },
    { id: 'json', label: t.jsonConversion, icon: '⚙️' },
  ];

  return (
    <header className="bg-white shadow-lg border-b">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-2">
            <div className="text-2xl">🔄</div>
            <h1 className="text-xl font-bold text-gray-900">{t.title}</h1>
          </div>

          <nav className="hidden md:flex space-x-1">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => onSectionChange(item.id)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  activeSection === item.id
                    ? 'bg-blue-500 text-white'
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                <span className="mr-2">{item.icon}</span>
                {item.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center space-x-3">
            <LanguageSelector />

            <div className="md:hidden">
              <select
                value={activeSection}
                onChange={(e) => onSectionChange(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md text-sm"
              >
                {menuItems.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.icon} {item.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}