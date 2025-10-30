
import React from 'react';
import { SunIcon, MoonIcon, SparklesIcon, LoadingIcon } from './Icons';
import type { AppSettings } from '../types';

interface SettingsBarProps {
  tone: string;
  onToneChange: (value: string) => void;
  onGenerate: () => void;
  isLoading: boolean;
  theme: AppSettings['theme'];
  onThemeToggle: () => void;
}

const StyledInput: React.FC<React.InputHTMLAttributes<HTMLInputElement>> = (props) => (
  <input
    {...props}
    className="w-full bg-light-input dark:bg-dark-input p-3 rounded-lg border-2 border-transparent focus:border-primary focus:ring-0 focus:outline-none transition-colors"
  />
);

export const SettingsBar: React.FC<SettingsBarProps> = ({
  tone,
  onToneChange,
  onGenerate,
  isLoading,
  theme,
  onThemeToggle,
}) => {
  return (
    <div className="bg-light-surface dark:bg-dark-surface rounded-lg p-4 shadow-md border border-gray-200 dark:border-gray-700">
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4 items-center">
        <div className="lg:col-span-2 flex items-center gap-4">
          <label className="text-sm font-medium text-gray-500 dark:text-gray-400 shrink-0">Brand Voice:</label>
          <StyledInput
            type="text"
            placeholder="e.g., Friendly, Professional, Urgent"
            value={tone}
            onChange={(e) => onToneChange(e.target.value)}
          />
        </div>
        
        <div className="lg:col-span-2 md:col-start-2 lg:col-start-3">
          <button
            onClick={onGenerate}
            disabled={isLoading}
            className="w-full flex items-center justify-center gap-2 bg-primary hover:bg-primary-hover text-white font-bold py-3 px-4 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? (
              <>
                <LoadingIcon />
                Generating...
              </>
            ) : (
              <>
                <SparklesIcon />
                Generate Sequence
              </>
            )}
          </button>
        </div>

        <div className="flex items-center justify-center md:justify-end md:col-start-3 lg:col-start-5">
           <button onClick={onThemeToggle} className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors">
            {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
          </button>
        </div>
      </div>
    </div>
  );
};
