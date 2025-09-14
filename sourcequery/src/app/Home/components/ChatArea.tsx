// components/ChatArea.tsx
'use client';

import { useState } from 'react';
import { Header } from './Header';
import { Modal } from './Modal';
import { FileUploader } from './FileUploader';
import { TextPaster } from './TextPaster';
import { PromptInput } from './PromptInput';
import { UploadCloud, ClipboardPaste } from 'lucide-react';

interface ChatAreaProps {
  onMenuClick: () => void;
}

enum ActiveModal {
  None,
  Upload,
  Paste,
}

export const ChatArea = ({ onMenuClick }: ChatAreaProps) => {
  const [activeModal, setActiveModal] = useState<ActiveModal>(ActiveModal.None);

  const handleProcessFile = (file: File) => {
    console.log('Processing file:', file.name);
    setActiveModal(ActiveModal.None);
  };

  const handleProcessText = (text: string) => {
    console.log('Processing text:', text.substring(0, 50) + '...');
    setActiveModal(ActiveModal.None);
  };

  return (
    <div className="relative flex flex-col h-full w-full max-w-4xl mx-auto px-4">
      <Header onMenuClick={onMenuClick} />
      <div className="flex-grow flex flex-col items-center justify-center pt-20 pb-12 overflow-y-auto">
        <div className="text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-3">How can I help you today?</h1>
          <p className="text-gray-400 max-w-md mx-auto">Start by uploading a document or pasting text to begin.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-12 w-full max-w-2xl">
          <button
            onClick={() => setActiveModal(ActiveModal.Upload)}
            className="bg-[#1C1C1C] border border-gray-700 hover:border-green-500 p-6 rounded-lg text-left transition-all flex flex-col items-start"
          >
            <div className="text-green-500 mb-3">
              <UploadCloud size={24} />
            </div>
            <h3 className="font-semibold text-white mb-1">Upload Document</h3>
            <p className="text-sm text-gray-400">Upload PDFs, DOCX, or TXT files to query your knowledge base.</p>
          </button>
          <button
            onClick={() => setActiveModal(ActiveModal.Paste)}
            className="bg-[#1C1C1C] border border-gray-700 hover:border-green-500 p-6 rounded-lg text-left transition-all flex flex-col items-start"
          >
            <div className="text-green-500 mb-3">
              <ClipboardPaste size={24} />
            </div>
            <h3 className="font-semibold text-white mb-1">Paste Text</h3>
            <p className="text-sm text-gray-400">Paste raw text directly to analyze and extract insights.</p>
          </button>
        </div>
      </div>
      <div className="mt-auto pb-4 md:pb-8">
        <PromptInput />
      </div>
      <Modal title="Upload Document" isOpen={activeModal === ActiveModal.Upload} onClose={() => setActiveModal(ActiveModal.None)}>
        <FileUploader onProcess={handleProcessFile} />
      </Modal>
      <Modal title="Paste Text" isOpen={activeModal === ActiveModal.Paste} onClose={() => setActiveModal(ActiveModal.None)}>
        <TextPaster onProcess={handleProcessText} />
      </Modal>
      <style jsx global>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background-color: #4a4a4a;
          border-radius: 10px;
          border: 3px solid transparent;
        }
        .custom-scrollbar {
          scrollbar-width: thin;
          scrollbar-color: #4a4a4a transparent;
        }
      `}</style>
    </div>
  );
};