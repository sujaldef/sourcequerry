// components/Header.tsx
'use client';

import { Menu } from 'lucide-react';

interface HeaderProps {
  onMenuClick: () => void;
}

export const Header = ({ onMenuClick }: HeaderProps) => {
  return (
    <header className="py-4 lg:hidden absolute top-0 left-0 right-0 z-20 px-4 backdrop-blur-sm">
      <button onClick={onMenuClick} className="p-2 rounded-md hover:bg-gray-800">
        <Menu size={24} />
      </button>
    </header>
  );
};