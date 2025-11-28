import React from 'react';
import { ComicPanelData } from '../types';
import { RefreshCw, Image as ImageIcon } from 'lucide-react';

interface ComicPanelProps {
  data: ComicPanelData;
  imageData: string | null;
  isGenerating: boolean;
  onGenerate: () => void;
}

export const ComicPanel: React.FC<ComicPanelProps> = ({ data, imageData, isGenerating, onGenerate }) => {
  return (
    <div className="relative flex flex-col border-4 border-black bg-white shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] transition-transform hover:-translate-y-1">
      
      {/* Header / Panel Number */}
      <div className="absolute top-0 left-0 bg-black text-white px-3 py-1 font-comic-title text-xl z-20">
        #{data.id}
      </div>

      {/* Image Area */}
      <div className="relative aspect-square w-full bg-gray-200 overflow-hidden group">
        {imageData ? (
          <img 
            src={`data:image/png;base64,${imageData}`} 
            alt={data.sceneDescription}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center text-gray-500">
             {isGenerating ? (
               <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-black mb-4"></div>
             ) : (
               <>
                 <ImageIcon className="w-12 h-12 mb-2 opacity-50" />
                 <p className="font-comic-body text-sm italic">{data.sceneDescription}</p>
               </>
             )}
          </div>
        )}

        {/* Generate Button (Visible on hover or if no image) */}
        {!isGenerating && (
          <button 
            onClick={onGenerate}
            className={`absolute top-2 right-2 p-2 bg-white border-2 border-black rounded-full hover:bg-comic-yellow transition-colors shadow-sm z-30 ${imageData ? 'opacity-0 group-hover:opacity-100' : 'opacity-100'}`}
            title="Generate Image"
          >
            <RefreshCw className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Dialogue Bubble */}
      <div className="relative -mt-8 mx-4 z-10 mb-4">
        <div className="bg-white border-2 border-black p-4 rounded-2xl shadow-[4px_4px_0px_0px_rgba(0,0,0,0.2)]">
          <p className="font-comic-body text-lg font-bold leading-tight text-center">
            "{data.dialogue}"
          </p>
          {/* Bubble Tail */}
          <div className="absolute -bottom-3 left-1/2 transform -translate-x-1/2 w-4 h-4 bg-white border-b-2 border-r-2 border-black rotate-45 hidden"></div>
        </div>
      </div>

      {/* Caption / Legend */}
      <div className="bg-comic-yellow border-t-4 border-black p-3 mt-auto">
        <p className="font-comic-body text-sm font-bold uppercase tracking-wide">
          <span className="bg-black text-white px-1 mr-1">INFO:</span>
          {data.caption}
        </p>
      </div>
    </div>
  );
};