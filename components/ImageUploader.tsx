import React, { useRef } from 'react';

interface ImageUploaderProps {
  file: File | null;
  onUpload: (file: File) => void;
  onClear: () => void;
  label: string;
  subLabel?: string;
  aspectRatio?: 'square' | 'portrait' | 'landscape' | 'tall';
  icon?: React.ReactNode;
}

export const ImageUploader: React.FC<ImageUploaderProps> = ({
  file,
  onUpload,
  onClear,
  label,
  subLabel,
  aspectRatio = 'square',
  icon,
}) => {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      onUpload(e.target.files[0]);
    }
  };

  const getAspectClass = () => {
    switch (aspectRatio) {
      case 'portrait': return 'aspect-[3/4]';
      case 'tall': return 'aspect-[9/16]';
      case 'landscape': return 'aspect-[16/9]';
      case 'square': default: return 'aspect-square';
    }
  };

  return (
    <div className={`relative flex flex-col group w-full ${getAspectClass()}`}>
      {file ? (
        <div className="relative w-full h-full rounded-2xl overflow-hidden shadow-lg border-2 border-game-primary/30 group-hover:border-game-primary transition-all">
          <img
            src={URL.createObjectURL(file)}
            alt={label}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
             <button
              onClick={(e) => {
                e.stopPropagation();
                onClear();
              }}
              className="bg-red-500 text-white p-2 rounded-full hover:bg-red-600 transform hover:scale-110 transition-all"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/><line x1="10" x2="10" y1="11" y2="17"/><line x1="14" x2="14" y1="11" y2="17"/></svg>
            </button>
          </div>
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-3">
             <span className="text-white text-xs font-semibold uppercase tracking-wider">{label}</span>
          </div>
        </div>
      ) : (
        <div
          onClick={() => inputRef.current?.click()}
          className="w-full h-full rounded-2xl border-2 border-dashed border-gray-300 bg-white/50 hover:bg-white/80 hover:border-game-primary/50 transition-all flex flex-col items-center justify-center cursor-pointer text-gray-400 hover:text-game-primary gap-2 p-4"
        >
          {icon || (
            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" x2="12" y1="3" y2="15"/></svg>
          )}
          <div className="text-center">
            <p className="font-semibold text-sm">{label}</p>
            {subLabel && <p className="text-xs opacity-70 mt-1">{subLabel}</p>}
          </div>
        </div>
      )}
      <input
        type="file"
        ref={inputRef}
        onChange={handleFileChange}
        accept="image/*"
        className="hidden"
      />
    </div>
  );
};