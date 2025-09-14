// components/PromptInput.tsx
'use client';

import { useState, useEffect, useRef } from 'react';
import { Mic, ArrowUp, User } from 'lucide-react';

export const PromptInput = () => {
  const [prompt, setPrompt] = useState('');
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      const scrollHeight = textareaRef.current.scrollHeight;
      textareaRef.current.style.height = `${scrollHeight}px`;
    }
  }, [prompt]);

  const handleSubmit = () => {
    if (prompt.trim()) {
      console.log(`Submitting prompt: ${prompt}`);
      setPrompt('');
    }
  };

  const handleVoice = () => {
    console.log('Voice input activated');
  };

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setPrompt(e.target.value);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  return (
    <div className="w-full">
      <div className="relative flex items-end min-h-[52px] bg-[#2a2a2e] border border-gray-700 rounded-2xl shadow-lg">
        <div className="absolute left-4 top-3.5 flex items-center">
          <User size={20} className="text-gray-400" />
        </div>
        <textarea
          ref={textareaRef}
          placeholder="Type your prompt here..."
          className="w-full resize-none bg-transparent pl-12 pr-24 py-3 text-base text-white placeholder-gray-500 focus:outline-none overflow-y-auto custom-scrollbar"
          style={{ minHeight: '52px', maxHeight: '250px', transition: 'height 0.2s ease-in-out' }}
          value={prompt}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          rows={1}
        />
        <div className="absolute right-4 bottom-3 flex items-center gap-2 md:gap-3">
          <button
            className="text-gray-400 hover:text-white transition-colors duration-200"
            onClick={handleVoice}
            aria-label="Use voice input"
          >
            <Mic size={20} />
          </button>
          <button
            className="bg-green-600 p-2 rounded-lg hover:bg-green-700 disabled:bg-gray-600 disabled:cursor-not-allowed transition-colors duration-200 flex items-center justify-center"
            onClick={handleSubmit}
            disabled={!prompt.trim()}
            aria-label="Submit prompt"
          >
            <ArrowUp size={20} className="text-white" />
          </button>
        </div>
      </div>
    </div>
  );
};