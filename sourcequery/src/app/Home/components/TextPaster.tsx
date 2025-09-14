// components/TextPaster.tsx
'use client';

import { useState } from 'react';

interface TextPasterProps {
  onProcess: (text: string) => void;
}

export const TextPaster = ({ onProcess }: TextPasterProps) => {
  const [text, setText] = useState('');

  return (
    <div>
      <textarea
        className="w-full h-40 p-3 bg-gray-800 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:ring-1 focus:ring-green-500 focus:outline-none resize-none"
        placeholder="Paste your text content here..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <button
        className="w-full mt-4 bg-green-600 text-white font-semibold py-2.5 px-4 rounded-lg hover:bg-green-700 transition-colors disabled:bg-gray-500 disabled:cursor-not-allowed"
        disabled={!text.trim()}
        onClick={() => onProcess(text)}
      >
        Process Text
      </button>
    </div>
  );
};