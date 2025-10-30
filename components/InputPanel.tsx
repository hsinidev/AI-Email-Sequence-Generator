
import React from 'react';
import type { AppSettings } from '../types';

interface InputPanelProps {
  settings: AppSettings;
  onSettingsChange: <K extends keyof AppSettings>(key: K, value: AppSettings[K]) => void;
}

const InputLabel: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <label className="block text-sm font-medium text-gray-500 dark:text-gray-400 mb-2">{children}</label>
);

const StyledInput: React.FC<React.InputHTMLAttributes<HTMLInputElement>> = (props) => (
  <input
    {...props}
    className="w-full bg-light-input dark:bg-dark-input p-3 rounded-lg border-2 border-transparent focus:border-primary focus:ring-0 focus:outline-none transition-colors"
  />
);

const StyledTextarea: React.FC<React.TextareaHTMLAttributes<HTMLTextAreaElement>> = (props) => (
    <textarea
        {...props}
        className="w-full h-full bg-light-input dark:bg-dark-input p-3 rounded-lg border-2 border-transparent focus:border-primary focus:ring-0 focus:outline-none resize-none transition-colors"
    />
);


export const InputPanel: React.FC<InputPanelProps> = ({ settings, onSettingsChange }) => {
  return (
    <div className="bg-light-surface dark:bg-dark-surface rounded-lg p-6 h-full flex flex-col gap-6 shadow-md border border-gray-200 dark:border-gray-700">
      <div>
        <InputLabel>Newsletter Topic / Product</InputLabel>
        <StyledInput
          type="text"
          placeholder="e.g., Python Dev Tips Newsletter, E-commerce Store"
          value={settings.product}
          onChange={(e) => onSettingsChange('product', e.target.value)}
        />
      </div>
      <div>
        <InputLabel>Sequence Goal</InputLabel>
        <StyledInput
          type="text"
          placeholder="e.g., Get user to use 1st product, Confirm subscription"
          value={settings.goal}
          onChange={(e) => onSettingsChange('goal', e.target.value)}
        />
      </div>
      <div className="flex-grow flex flex-col min-h-0">
        <InputLabel>Key Value/Content Points (For the 3 emails)</InputLabel>
        <StyledTextarea
          placeholder="Describe what each email should accomplish..."
          value={settings.content}
          onChange={(e) => onSettingsChange('content', e.target.value)}
        />
      </div>
    </div>
  );
};
