
import React, { useState } from 'react';
import BookScene from './components/BookScene';
import Sidebar from './components/Sidebar';
import { INITIAL_BOOK_CONFIG, BookConfig } from './types';
import { Maximize, HelpCircle } from 'lucide-react';

const App: React.FC = () => {
  const [config, setConfig] = useState<BookConfig>(INITIAL_BOOK_CONFIG);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  return (
    <div className="flex h-screen w-full bg-black overflow-hidden font-sans">
      {/* Sidebar Overlay for Mobile */}
      <div 
        className={`fixed inset-0 z-40 bg-black/50 lg:hidden transition-opacity ${isSidebarOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
        onClick={() => setIsSidebarOpen(false)}
      />

      {/* Control Panel */}
      <aside className={`fixed inset-y-0 left-0 z-50 lg:relative lg:translate-x-0 transition-transform duration-300 ease-in-out ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <Sidebar config={config} setConfig={setConfig} />
      </aside>

      {/* Main Viewport */}
      <main className="flex-1 relative flex flex-col min-w-0 h-full">
        {/* Header Controls */}
        <div className="absolute top-0 left-0 right-0 z-10 p-4 flex justify-between items-center pointer-events-none">
          <div className="flex gap-2 pointer-events-auto">
             <button 
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="lg:hidden p-2 bg-zinc-900/80 border border-zinc-700 rounded-lg text-white hover:bg-zinc-800 transition-all backdrop-blur-md"
            >
              <Settings2 size={20} />
            </button>
          </div>
          
          <div className="flex gap-2 pointer-events-auto">
            <button className="p-2 bg-zinc-900/80 border border-zinc-700 rounded-lg text-white hover:bg-zinc-800 transition-all backdrop-blur-md">
              <HelpCircle size={20} />
            </button>
            <button className="p-2 bg-zinc-900/80 border border-zinc-700 rounded-lg text-white hover:bg-zinc-800 transition-all backdrop-blur-md">
              <Maximize size={20} />
            </button>
          </div>
        </div>

        {/* Labels Overlay */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 pointer-events-none">
          <div className="px-6 py-3 bg-zinc-900/40 backdrop-blur-lg border border-zinc-700/50 rounded-full text-zinc-300 text-sm flex items-center gap-4">
            <span className="flex items-center gap-2">
              <kbd className="px-2 py-0.5 bg-zinc-800 border border-zinc-600 rounded text-[10px] text-zinc-400">Left Click</kbd> Rotate
            </span>
            <div className="w-[1px] h-4 bg-zinc-700" />
            <span className="flex items-center gap-2">
              <kbd className="px-2 py-0.5 bg-zinc-800 border border-zinc-600 rounded text-[10px] text-zinc-400">Scroll</kbd> Zoom
            </span>
          </div>
        </div>

        {/* 3D Scene */}
        <div className="w-full h-full">
          <BookScene config={config} />
        </div>
      </main>

      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #3f3f46;
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #52525b;
        }
      `}</style>
    </div>
  );
};

// Helper for local dev if missing lucide settings icon
const Settings2 = ({ size, className }: { size: number, className?: string }) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <path d="M20 7h-9" /><path d="M14 17H5" /><circle cx="17" cy="17" r="3" /><circle cx="7" cy="7" r="3" />
  </svg>
);

export default App;
