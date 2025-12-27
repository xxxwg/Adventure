import React, { useState } from 'react';
import { ImageUploader } from './components/ImageUploader';
import { ResultDisplay } from './components/ResultDisplay';
import { generateGameScene } from './services/geminiService';
import { PetImages, UploadType } from './types';

const App: React.FC = () => {
  const [images, setImages] = useState<PetImages>({
    front: null,
    side: null,
    back: null,
    scene: null,
  });
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleUpload = (type: UploadType, file: File) => {
    setImages((prev) => ({ ...prev, [type]: file }));
    setError(null);
  };

  const handleClear = (type: UploadType) => {
    setImages((prev) => ({ ...prev, [type]: null }));
  };

  const handleReset = () => {
    setResult(null);
    setImages({ front: null, side: null, back: null, scene: null });
  };

  const handleGenerate = async () => {
    if (!images.front || !images.side || !images.back || !images.scene) {
      setError("Please upload all 4 images to continue.");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const generatedImage = await generateGameScene(
        images.front,
        images.side,
        images.back,
        images.scene
      );
      setResult(generatedImage);
    } catch (err: any) {
      console.error(err);
      setError("Failed to generate the image. Please try again. Make sure your API key is valid.");
    } finally {
      setLoading(false);
    }
  };

  const isReady = images.front && images.side && images.back && images.scene;

  return (
    <div className="min-h-screen p-4 sm:p-8 font-sans text-gray-800">
      <header className="max-w-6xl mx-auto mb-12 text-center">
        <h1 className="text-4xl sm:text-5xl font-display font-bold bg-clip-text text-transparent bg-gradient-to-r from-game-primary via-game-accent to-game-secondary mb-3">
          Pet Game Avatar
        </h1>
        <p className="text-gray-500 text-lg max-w-2xl mx-auto">
          Upload 3 views of your pet and a game scene. AI will turn your pet into the main character!
        </p>
      </header>

      <main className="max-w-6xl mx-auto">
        {result ? (
          <ResultDisplay imageUrl={result} onReset={handleReset} />
        ) : (
          <div className="flex flex-col gap-8 animate-fade-in-up">
            
            {/* Pet Reference Section */}
            <div className="bg-white/80 backdrop-blur-sm p-6 sm:p-8 rounded-3xl shadow-sm border border-white">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-8 h-8 rounded-full bg-game-primary/10 flex items-center justify-center text-game-primary font-bold">1</div>
                <h2 className="text-xl font-bold text-gray-700">Pet Reference Photos</h2>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                <ImageUploader
                  file={images.front}
                  onUpload={(f) => handleUpload('front', f)}
                  onClear={() => handleClear('front')}
                  label="Front View"
                  subLabel="Face forward"
                  icon={
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="10" r="3"/><path d="M7 20.662V19a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v1.662"/></svg>
                  }
                />
                <ImageUploader
                  file={images.side}
                  onUpload={(f) => handleUpload('side', f)}
                  onClear={() => handleClear('side')}
                  label="Side View"
                  subLabel="Profile shot"
                  icon={
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
                  }
                />
                <ImageUploader
                  file={images.back}
                  onUpload={(f) => handleUpload('back', f)}
                  onClear={() => handleClear('back')}
                  label="Back View"
                  subLabel="From behind"
                  icon={
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18"/><path d="M9 21V9"/></svg>
                  }
                />
              </div>
            </div>

            {/* Scene Section */}
            <div className="bg-white/80 backdrop-blur-sm p-6 sm:p-8 rounded-3xl shadow-sm border border-white">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-8 h-8 rounded-full bg-game-accent/10 flex items-center justify-center text-game-accent font-bold">2</div>
                <h2 className="text-xl font-bold text-gray-700">Game Scene</h2>
              </div>
              
              <div className="w-full">
                <ImageUploader
                  file={images.scene}
                  onUpload={(f) => handleUpload('scene', f)}
                  onClear={() => handleClear('scene')}
                  label="Level Background"
                  subLabel="Upload a game screenshot or level art (Tall/Mobile Format Preferred)"
                  aspectRatio="tall"
                  icon={
                     <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>
                  }
                />
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col items-center gap-4 py-4">
              {error && (
                <div className="bg-red-50 text-red-600 px-4 py-2 rounded-lg border border-red-200 text-sm">
                  {error}
                </div>
              )}
              
              <button
                onClick={handleGenerate}
                disabled={!isReady || loading}
                className={`
                  relative overflow-hidden group px-12 py-4 rounded-full font-display font-bold text-xl tracking-wide shadow-xl transition-all
                  ${!isReady 
                    ? 'bg-gray-300 text-gray-500 cursor-not-allowed' 
                    : 'bg-gradient-to-r from-game-primary to-game-secondary text-white hover:shadow-2xl hover:scale-105 active:scale-95'
                  }
                `}
              >
                {loading ? (
                  <div className="flex items-center gap-3">
                    <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    <span>Summoning Character...</span>
                  </div>
                ) : (
                  <span className="flex items-center gap-2">
                    START LEVEL <span className="group-hover:translate-x-1 transition-transform">🚀</span>
                  </span>
                )}
              </button>
            </div>

          </div>
        )}
      </main>

      <footer className="mt-16 text-center text-gray-400 text-sm">
        <p>Powered by Google Gemini 2.5 Flash</p>
      </footer>
    </div>
  );
};

export default App;