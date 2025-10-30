
import React, { useState } from 'react';
import type { SequenceData } from '../types';
import { CopyIcon, CheckIcon } from './Icons';

interface OutputPanelProps {
  sequenceData: SequenceData | null;
  error: string | null;
}

const emailKeys: (keyof SequenceData)[] = ['email_1', 'email_2', 'email_3'];
const tabTitles = {
    email_1: "Email 1 (Welcome)",
    email_2: "Email 2 (Value)",
    email_3: "Email 3 (CTA)",
};

export const OutputPanel: React.FC<OutputPanelProps> = ({ sequenceData, error }) => {
  const [activeTab, setActiveTab] = useState<keyof SequenceData>('email_1');
  const [copiedStates, setCopiedStates] = useState<Record<string, boolean>>({});

  const handleCopy = (emailKey: keyof SequenceData) => {
    if (!sequenceData) return;
    const email = sequenceData[emailKey];
    const contentToCopy = `Subject: ${email.subject}\n\n${email.body}`;
    navigator.clipboard.writeText(contentToCopy);
    setCopiedStates(prev => ({ ...prev, [emailKey]: true }));
    setTimeout(() => {
        setCopiedStates(prev => ({ ...prev, [emailKey]: false }));
    }, 2000);
  };
  
  return (
    <div className="bg-light-surface dark:bg-dark-surface rounded-lg p-2 sm:p-4 h-full flex flex-col shadow-md border border-gray-200 dark:border-gray-700">
      <div className="flex border-b border-gray-300 dark:border-gray-600">
        {emailKeys.map(key => (
          <button
            key={key}
            onClick={() => setActiveTab(key)}
            className={`py-2 px-4 text-sm sm:text-base font-medium transition-colors ${
              activeTab === key
                ? 'border-b-2 border-primary text-primary'
                : 'text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200'
            }`}
          >
            {tabTitles[key]}
          </button>
        ))}
      </div>
      <div className="flex-grow p-2 sm:p-4 min-h-0">
        {error ? (
            <div className="w-full h-full flex items-center justify-center">
              <pre className="text-red-500 whitespace-pre-wrap p-4 bg-red-500/10 rounded-lg">{error}</pre>
            </div>
        ) : sequenceData ? (
             emailKeys.map(key => (
              <div key={key} className={`flex flex-col h-full ${activeTab === key ? '' : 'hidden'}`}>
                <div className="flex-shrink-0 flex items-center gap-4 mb-4">
                   <input
                    type="text"
                    readOnly
                    value={sequenceData[key].subject}
                    className="flex-grow bg-light-input dark:bg-dark-input p-3 rounded-lg border-2 border-transparent font-semibold"
                    />
                    <button onClick={() => handleCopy(key)} className="flex items-center gap-2 bg-gray-200 dark:bg-gray-600 hover:bg-gray-300 dark:hover:bg-gray-500 text-sm font-bold py-2 px-4 rounded-lg transition-colors">
                        {copiedStates[key] ? <CheckIcon/> : <CopyIcon />}
                        {copiedStates[key] ? 'Copied!' : 'Copy'}
                    </button>
                </div>
                <div className="flex-grow bg-light-input dark:bg-dark-input rounded-lg min-h-0">
                    <textarea
                        readOnly
                        value={`[${sequenceData[key].delay}]\n\n${sequenceData[key].body}`}
                        className="w-full h-full p-3 bg-transparent resize-none focus:outline-none leading-relaxed"
                    />
                </div>
              </div>
            ))
        ) : (
             <div className="w-full h-full flex items-center justify-center text-gray-500 dark:text-gray-400">
                <p>Generated email sequence will appear here...</p>
            </div>
        )}
      </div>
    </div>
  );
};
