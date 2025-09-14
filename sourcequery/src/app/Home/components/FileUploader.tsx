// components/FileUploader.tsx
'use client';

import { useState } from 'react';
import { UploadCloud, FileIcon, X } from 'lucide-react';

interface FileUploaderProps {
  onProcess: (file: File) => void;
}

export const FileUploader = ({ onProcess }: FileUploaderProps) => {
  const [file, setFile] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) setFile(e.target.files[0]);
  };

  const handleDragEnter = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files?.[0]) setFile(e.dataTransfer.files[0]);
  };

  return (
    <div>
      {!file ? (
        <div
          onDragEnter={handleDragEnter}
          onDragOver={handleDragEnter}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          className={`border-2 border-dashed border-gray-600 rounded-lg p-8 text-center cursor-pointer transition-colors ${isDragging ? 'bg-gray-700 border-green-500' : 'hover:bg-gray-800'}`}
        >
          <input type="file" id="file-upload" className="hidden" accept=".pdf,.txt,.docx" onChange={handleFileChange} />
          <label htmlFor="file-upload" className="cursor-pointer">
            <UploadCloud className="mx-auto h-12 w-12 text-gray-400" />
            <p className="mt-2 text-sm text-gray-300">
              <span className="font-semibold text-green-500">Click to upload</span> or drag and drop
            </p>
            <p className="text-xs text-gray-500 mt-1">PDF, DOCX, or TXT</p>
          </label>
        </div>
      ) : (
        <div className="bg-gray-700 p-4 rounded-lg flex items-center justify-between">
          <div className="flex items-center gap-3 overflow-hidden">
            <FileIcon className="h-6 w-6 text-green-400 flex-shrink-0" />
            <span className="text-sm text-white truncate">{file.name}</span>
          </div>
          <button onClick={() => setFile(null)} className="text-gray-400 hover:text-white flex-shrink-0">
            <X size={18} />
          </button>
        </div>
      )}
      <button
        className="w-full mt-4 bg-green-600 text-white font-semibold py-2.5 px-4 rounded-lg hover:bg-green-700 transition-colors disabled:bg-gray-500 disabled:cursor-not-allowed"
        disabled={!file}
        onClick={() => file && onProcess(file)}
      >
        Upload and Process
      </button>
    </div>
  );
};