"use client";

import { useState } from "react";
import WelcomePage from "./WelcomePage";
import { Sidebar } from "./Home/components/Sidebar";
import { ChatArea } from "./Home/components/ChatArea";

export default function Home() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [showWelcome, setShowWelcome] = useState(true);

  const handleSelectChat = (chatId: string) => {
    console.log(`Chat selected in parent: ${chatId}`);
  };

  const handleSelectFolder = (folder: string) => {
    console.log(`Folder selected in parent: ${folder}`);
  };

  // Show Welcome screen first
  if (showWelcome) {
    return <WelcomePage onEnter={() => setShowWelcome(false)} />;
  }

  // After entering → show Chat UI
  return (
    <div className="relative flex h-screen w-full bg-[#0D0D0D] text-gray-200 font-sans overflow-hidden">
      {/* Aurora background effects */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[400px] h-[400px] bg-green-900/40 rounded-full blur-3xl animate-aurora-1"></div>
        <div className="absolute top-[-15%] right-[-15%] w-[350px] h-[350px] bg-teal-900/40 rounded-full blur-3xl animate-aurora-2"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-[300px] h-[300px] bg-emerald-900/40 rounded-full blur-3xl animate-aurora-3"></div>
        <div className="absolute bottom-[-15%] right-[-15%] w-[360px] h-[360px] bg-green-800/40 rounded-full blur-3xl animate-aurora-2"></div>
        <div className="absolute top-[40%] left-[30%] w-[280px] h-[280px] bg-teal-800/40 rounded-full blur-3xl animate-aurora-3"></div>
      </div>

      {/* Sidebar + Chat */}
      <Sidebar
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
        onSelectChat={handleSelectChat}
      />

      <main className="flex-1 flex flex-col transition-all duration-300">
        <ChatArea onMenuClick={() => setIsSidebarOpen(true)} />
      </main>
    </div>
  );
}
