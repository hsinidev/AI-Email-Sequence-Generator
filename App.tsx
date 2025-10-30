import React, { useState, useEffect, useCallback } from 'react';
import { InputPanel } from './components/InputPanel';
import { OutputPanel } from './components/OutputPanel';
import { SettingsBar } from './components/SettingsBar';
import { generateEmailSequence } from './services/geminiService';
import type { AppSettings, SequenceData } from './types';
import { DEFAULT_CONTENT, DEFAULT_GOAL, DEFAULT_TONE } from './constants';

const App: React.FC = () => {
  const [settings, setSettings] = useState<AppSettings>({
    product: '',
    goal: DEFAULT_GOAL,
    content: DEFAULT_CONTENT,
    tone: DEFAULT_TONE,
    theme: 'dark',
  });
  const [sequenceData, setSequenceData] = useState<SequenceData | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    try {
      const savedSettings = localStorage.getItem('sequencerSettings');
      if (savedSettings) {
        const parsedSettings = JSON.parse(savedSettings);
        setSettings(parsedSettings);
        document.documentElement.classList.toggle('dark', parsedSettings.theme === 'dark');
      } else {
         document.documentElement.classList.add('dark');
      }
    } catch (e) {
      console.error("Failed to load settings from localStorage", e);
      document.documentElement.classList.add('dark');
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem('sequencerSettings', JSON.stringify(settings));
    } catch (e) {
      console.error("Failed to save settings to localStorage", e);
    }
  }, [settings]);

  useEffect(() => {
    // Clear error state when user starts providing a product topic
    if (error && settings.product.trim()) {
      setError(null);
    }
  }, [settings.product, error]);

  const handleSettingsChange = useCallback(<K extends keyof AppSettings>(key: K, value: AppSettings[K]) => {
    setSettings(prev => ({ ...prev, [key]: value }));
  }, []);

  const handleThemeToggle = useCallback(() => {
    const newTheme = settings.theme === 'dark' ? 'light' : 'dark';
    handleSettingsChange('theme', newTheme);
    document.documentElement.classList.toggle('dark', newTheme === 'dark');
  }, [settings.theme, handleSettingsChange]);

  const handleGenerate = useCallback(async () => {
    // Client-side validation to prevent unnecessary API calls
    if (!settings.product.trim()) {
      setError('Newsletter Topic / Product is required.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setSequenceData(null);

    try {
      const result = await generateEmailSequence({
        product: settings.product,
        goal: settings.goal,
        content: settings.content,
        tone: settings.tone,
      });
      setSequenceData(result);
    } catch (e) {
      const errorMessage = e instanceof Error ? e.message : 'An unknown error occurred.';
      setError(`--- AN ERROR OCCURRED ---\n${errorMessage}`);
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  }, [settings]);

  return (
    <div className="flex flex-col h-screen font-sans text-light-text dark:text-dark-text p-4 md:p-6 lg:p-8 gap-4 md:gap-6">
      <main className="flex-grow grid grid-cols-1 lg:grid-cols-5 gap-4 md:gap-6 min-h-0">
        <div className="lg:col-span-2">
          <InputPanel settings={settings} onSettingsChange={handleSettingsChange} />
        </div>
        <div className="lg:col-span-3">
          <OutputPanel sequenceData={sequenceData} error={error} />
        </div>
      </main>
      <footer className="flex-shrink-0">
        <SettingsBar
          tone={settings.tone}
          onToneChange={(value) => handleSettingsChange('tone', value)}
          onGenerate={handleGenerate}
          isLoading={isLoading}
          theme={settings.theme}
          onThemeToggle={handleThemeToggle}
        />
        <div className="text-center text-xs text-gray-400 dark:text-gray-500 mt-2">
          Developed by <a href="https://github.com/hsinidev" target="_blank" rel="noopener noreferrer" className="underline hover:text-primary transition-colors">hsini mohamed</a>
        </div>
      </footer>
    </div>
  );
};

export default App;