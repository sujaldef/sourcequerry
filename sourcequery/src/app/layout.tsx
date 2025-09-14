// app/layout.tsx
import './globals.css';
import { ReactNode } from 'react';

export const metadata = {
  title: 'Chat App',
  description: 'A chat application with file upload and text processing',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-[#0D0D0D] text-gray-200 font-sans">
        {children}
      </body>
    </html>
  );
}