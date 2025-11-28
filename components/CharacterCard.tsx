import React from 'react';
import { CharacterProfile } from '../types';
import { User, Zap, CloudLightning, RefreshCw } from 'lucide-react';

interface CharacterCardProps {
  data: CharacterProfile;
  imageData: string | null;
  isGenerating: boolean;
  onGenerate: () => void;
}

export const CharacterCard: React.FC<CharacterCardProps> = ({ data, imageData, isGenerating, onGenerate }) => {
  return (
    <div className="flex flex-col bg-white border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] overflow-hidden h-full">
      {/* Image Section */}
      <div className="relative h-64 bg-gray-200 border-b-4 border-black group">
        {imageData ? (
          <img 
            src={`data:image/png;base64,${imageData}`} 
            alt={data.name}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center bg-gray-100 text-gray-400">
            {isGenerating ? (
              <div className="animate-spin rounded-full h-10 w-10 border-b-4 border-comic-blue"></div>
            ) : (
              <User className="w-20 h-20 opacity-30" />
            )}
            <span className="mt-2 font-comic-body text-sm font-bold opacity-50">SIN IMAGEN</span>
          </div>
        )}
        
        {!isGenerating && (
          <button 
            onClick={onGenerate}
            className={`absolute top-2 right-2 p-2 bg-white border-2 border-black rounded-full hover:bg-comic-yellow transition-all z-10 ${imageData ? 'opacity-0 group-hover:opacity-100' : 'opacity-100'}`}
            title="Generar Retrato"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Info Section */}
      <div className="p-4 flex-grow flex flex-col">
        <div className="flex justify-between items-baseline mb-2 border-b-2 border-gray-200 pb-2">
          <h3 className="text-2xl font-comic-title text-black">{data.name}</h3>
          <span className="font-comic-body font-bold text-gray-500">{data.age} AÑOS</span>
        </div>
        
        <div className="mb-4">
          <span className="inline-block bg-comic-blue text-white text-xs font-bold px-2 py-1 border-2 border-black rounded shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
            {data.role.toUpperCase()}
          </span>
        </div>

        <div className="space-y-3 font-comic-body">
          <div className="flex gap-2">
            <Zap className="w-5 h-5 text-comic-yellow flex-shrink-0 fill-black stroke-black" />
            <p className="text-sm leading-tight">
              <span className="font-bold block mb-1">Perfil & Aspiraciones:</span>
              {data.bio}
            </p>
          </div>
          
          <div className="flex gap-2">
            <CloudLightning className="w-5 h-5 text-comic-red flex-shrink-0" />
            <p className="text-sm leading-tight text-gray-700">
              <span className="font-bold block mb-1 text-comic-red">Impacto de la Crisis:</span>
              {data.stormImpact}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};