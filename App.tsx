import React, { useState, useCallback } from 'react';
import { COMIC_PANELS, CHARACTERS } from './constants';
import { ComicPanel } from './components/ComicPanel';
import { CharacterCard } from './components/CharacterCard';
import { generateComicImage } from './services/geminiService';
import { Wand2, AlertTriangle, Users } from 'lucide-react';

const App: React.FC = () => {
  // Map of panel/character ID to base64 image string
  const [images, setImages] = useState<Record<string | number, string>>({});
  // Map of ID to loading state
  const [loadingStates, setLoadingStates] = useState<Record<string | number, boolean>>({});
  // Global generation state
  const [isGeneratingAll, setIsGeneratingAll] = useState(false);

  const handleGenerateSingle = useCallback(async (id: number | string, description: string) => {
    setLoadingStates(prev => ({ ...prev, [id]: true }));
    try {
      const base64Data = await generateComicImage(description);
      if (base64Data) {
        setImages(prev => ({ ...prev, [id]: base64Data }));
      }
    } catch (error) {
      console.error(`Failed to generate item ${id}`, error);
    } finally {
      setLoadingStates(prev => ({ ...prev, [id]: false }));
    }
  }, []);

  const handleGenerateAll = useCallback(async () => {
    setIsGeneratingAll(true);
    
    // Generate Characters first
    for (const char of CHARACTERS) {
      if (!images[char.id]) {
         await handleGenerateSingle(char.id, char.description);
      }
    }

    // Process panels sequentially to avoid rate limits
    for (const panel of COMIC_PANELS) {
      if (!images[panel.id]) {
        await handleGenerateSingle(panel.id, panel.sceneDescription);
      }
    }
    
    setIsGeneratingAll(false);
  }, [images, handleGenerateSingle]);

  const hasApiKey = !!process.env.API_KEY;

  return (
    <div className="min-h-screen bg-[url('https://www.transparenttextures.com/patterns/dot-grid.png')] bg-fixed bg-gray-50 pb-20">
      
      {/* Navbar / Header */}
      <header className="sticky top-0 z-50 bg-black text-white shadow-lg border-b-4 border-comic-yellow">
        <div className="container mx-auto px-4 py-3 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <h1 className="text-3xl md:text-4xl font-comic-title tracking-wider text-comic-yellow drop-shadow-md">
              URBANA GO
            </h1>
            <span className="hidden md:inline-block font-comic-body text-gray-300">
              | La Tormenta Perfecta
            </span>
          </div>

          <button
            onClick={handleGenerateAll}
            disabled={isGeneratingAll || !hasApiKey}
            className={`flex items-center gap-2 px-6 py-2 rounded-full font-bold font-comic-body text-black transition-all transform hover:scale-105 active:scale-95 ${
              isGeneratingAll 
                ? 'bg-gray-400 cursor-not-allowed' 
                : hasApiKey 
                  ? 'bg-comic-blue hover:bg-teal-400 shadow-[4px_4px_0px_0px_rgba(255,255,255,0.3)]' 
                  : 'bg-gray-600 text-gray-400 cursor-not-allowed'
            }`}
          >
            <Wand2 className={`w-5 h-5 ${isGeneratingAll ? 'animate-spin' : ''}`} />
            {isGeneratingAll ? 'Dibujando Todo...' : 'Generar Cómic (IA)'}
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        
        {/* Intro Banner */}
        <div className="max-w-4xl mx-auto mb-12 text-center bg-white border-4 border-black p-8 shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] rotate-1">
          <h2 className="text-2xl md:text-3xl font-comic-title mb-4">
            Caso de Estudio: Florencia, Caquetá
          </h2>
          <p className="font-comic-body text-xl text-gray-700">
            Una historia sobre cómo la oferta y la demanda, el clima y la tecnología chocan en el mundo de la logística.
          </p>
          {!hasApiKey && (
             <div className="mt-4 p-4 bg-red-100 border-2 border-red-500 rounded flex items-center gap-3 text-left">
               <AlertTriangle className="text-red-600 w-6 h-6 flex-shrink-0" />
               <p className="text-sm text-red-800 font-comic-body">
                 <strong>Nota:</strong> No se detectó una API Key. La generación de imágenes con IA está deshabilitada.
               </p>
             </div>
          )}
        </div>

        {/* Characters Section */}
        <div className="mb-16">
          <div className="flex items-center gap-3 mb-6">
            <Users className="w-8 h-8 text-black" />
            <h2 className="text-3xl font-comic-title text-black bg-comic-yellow px-4 py-1 border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transform -rotate-1">
              Protagonistas
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {CHARACTERS.map((char) => (
              <CharacterCard
                key={char.id}
                data={char}
                imageData={images[char.id] || null}
                isGenerating={loadingStates[char.id] || false}
                onGenerate={() => hasApiKey && handleGenerateSingle(char.id, char.description)}
              />
            ))}
          </div>
        </div>

        {/* Comic Grid */}
        <div>
          <h2 className="text-3xl font-comic-title text-white mb-6 inline-block bg-black px-4 py-1 border-2 border-comic-red shadow-[4px_4px_0px_0px_rgba(255,255,255,1)] transform rotate-1">
            La Historia
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {COMIC_PANELS.map((panel) => (
              <ComicPanel
                key={panel.id}
                data={panel}
                imageData={images[panel.id] || null}
                isGenerating={loadingStates[panel.id] || false}
                onGenerate={() => hasApiKey && handleGenerateSingle(panel.id, panel.sceneDescription)}
              />
            ))}
          </div>
        </div>

      </main>

      {/* Footer */}
      <footer className="bg-black text-white py-8 border-t-8 border-comic-red mt-12">
        <div className="container mx-auto px-4 text-center font-comic-body">
          <p className="text-xl mb-2">URBANA GO &copy; 2024</p>
          <p className="text-gray-400 text-sm">Desarrollado con React, Tailwind & Gemini API</p>
        </div>
      </footer>
    </div>
  );
};

export default App;