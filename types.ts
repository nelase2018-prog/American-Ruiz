export interface ComicPanelData {
  id: number;
  sceneDescription: string;
  dialogue: string;
  caption: string;
  character?: string;
}

export interface GeneratedImage {
  id: number;
  data: string; // Base64
}

export interface CharacterProfile {
  id: string;
  name: string;
  role: string;
  age: number;
  description: string;
  bio: string;
  stormImpact: string;
}