import React from 'react';

interface ResultDisplayProps {
  imageUrl: string;
  onReset: () => void;
}

export const ResultDisplay: React.FC<ResultDisplayProps> = ({ imageUrl, onReset }) => {
  return (
    <div className="flex flex-col items-center animate-fade-in w-full max-w-4xl mx-auto">
      <div className="bg-white p-6 rounded-3xl shadow-xl w-full border border-white/50 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-game-primary via-game-accent to-game-secondary"></div>
        
        <h2 className="text-2xl font-display font-bold text-gray-800 mb-6 text-center">
          Adventure Awaits! 🐾
        </h2>

        <div className="relative group rounded-xl overflow-hidden shadow-inner bg-gray-50 border border-gray-100">
          <img 
            src={imageUrl} 
            alt="Generated Game Scene" 
            className="w-full h-auto max-h-[70vh] object-contain mx-auto"
          />
          <div className="absolute inset-0 pointer-events-none ring-1 ring-inset ring-black/10 rounded-xl"></div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
          <a
            href={imageUrl}
            download="pet-game-avatar.png"
            className="flex items-center justify-center gap-2 px-8 py-3 bg-game-primary hover:bg-indigo-600 text-white rounded-full font-semibold transition-all transform hover:scale-105 shadow-lg shadow-indigo-200"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/></svg>
            Download Image
          </a>
          
          <button
            onClick={onReset}
            className="flex items-center justify-center gap-2 px-8 py-3 bg-white border border-gray-200 hover:bg-gray-50 text-gray-700 rounded-full font-semibold transition-all"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 12"/><path d="M3 3v9h9"/></svg>
            Create Another
          </button>
        </div>
      </div>
    </div>
  );
};