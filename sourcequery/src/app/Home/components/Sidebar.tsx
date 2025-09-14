'use client';

import { useState } from 'react';
import { Search, Plus, Settings2, X } from 'lucide-react';

const CHATS = [
  { id: '1', title: 'Plan a 3-day trip', preview: 'A 3-day trip to see the northern lights...' },
  { id: '2', title: 'Customer Loyalty Program', preview: 'Here are seven ideas for a customer...' },
  { id: '3', title: 'Gift ideas for fishing lover', preview: 'Here are some gift ideas for your...' },
];

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectChat?: (chatId: string) => void; // Optional callback for chat selection
}

export const Sidebar = ({ isOpen, onClose, onSelectChat }: SidebarProps) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedChat, setSelectedChat] = useState<string | null>(null);

  // Filter chats based on search query
  const filteredChats = CHATS.filter((chat) =>
    chat.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    chat.preview.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleNewChat = () => {
    console.log('Creating new chat...');
    // Placeholder for creating a new chat
  };

  const handleSettings = () => {
    console.log('Opening settings...');
    // Placeholder for settings functionality
  };

  const handleChatClick = (chatId: string) => {
    setSelectedChat(chatId === selectedChat ? null : chatId);
    if (onSelectChat) onSelectChat(chatId);
    console.log(`Selected chat: ${chatId}`);
  };

  return (
    <>
      {/* Overlay for mobile */}
      <div
        className={`fixed inset-0 bg-black bg-opacity-50 z-30 lg:hidden transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={onClose}
      />
      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 h-full w-72 bg-[#171717] p-3 flex flex-col z-40 transform transition-transform duration-300 lg:relative lg:translate-x-0 ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}
      >
        {/* Header */}
        <div className="flex justify-between items-center mb-4">
          <h1 className="text-xl font-semibold text-white">My Chats</h1>
          <div className="flex items-center gap-2">
            <button
              className="p-2 hover:bg-gray-700 rounded-md"
              onClick={handleSettings}
              aria-label="Open settings"
            >
              <Settings2 size={20} className="text-gray-400" />
            </button>
            <button
              className="p-2 hover:bg-gray-700 rounded-md lg:hidden"
              onClick={onClose}
              aria-label="Close sidebar"
            >
              <X size={20} className="text-gray-400" />
            </button>
          </div>
        </div>
        {/* Search */}
        <div className="relative mb-4">
          <Search
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            size={18}
          />
          <input
            type="text"
            placeholder="Search chats..."
            className="w-full bg-[#262626] border border-gray-600 rounded-md pl-10 pr-4 py-2 text-sm text-white focus:outline-none focus:ring-1 focus:ring-green-500"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        {/* Chats */}
        <div className="flex-grow overflow-y-auto pr-1 custom-scrollbar">
          <h2 className="text-xs text-gray-400 font-medium px-2 mb-2">Chats</h2>
          {filteredChats.length > 0 ? (
            filteredChats.map((chat) => (
              <div
                key={chat.id}
                className={`p-2 rounded-md cursor-pointer transition-colors ${selectedChat === chat.id ? 'bg-gray-700' : 'hover:bg-gray-700'}`}
                onClick={() => handleChatClick(chat.id)}
              >
                <p className="text-sm font-medium text-white truncate">{chat.title}</p>
                <p className="text-xs text-gray-400 truncate">{chat.preview}</p>
              </div>
            ))
          ) : (
            <p className="text-xs text-gray-400 px-2">No chats found</p>
          )}
        </div>
        {/* Footer */}
        <div className="mt-auto pt-2">
          <button
            className="w-full flex items-center justify-center gap-2 bg-green-600 text-white font-semibold py-3 px-4 rounded-lg hover:bg-green-700 transition-colors"
            onClick={handleNewChat}
          >
            <Plus size={20} />
            New chat
          </button>
        </div>
      </aside>
    </>
  );
};