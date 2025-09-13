'use client';

import dynamic from 'next/dynamic';
import { ReactNode } from 'react';

const LanguageProvider = dynamic(
  () => import('@/contexts/LanguageContext').then((mod) => ({ default: mod.LanguageProvider })),
  {
    ssr: false,
    loading: () => <div className="min-h-screen bg-gray-50"></div>
  }
);

interface ClientLanguageProviderProps {
  children: ReactNode;
}

export default function ClientLanguageProvider({ children }: ClientLanguageProviderProps) {
  return <LanguageProvider>{children}</LanguageProvider>;
}