import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const generateComicImage = async (sceneDescription: string): Promise<string | null> => {
  if (!apiKey) {
    console.warn("API Key not found. Image generation skipped.");
    return null;
  }

  try {
    const prompt = `Vibrant comic book style illustration, expressive characters, dynamic composition, professional graphic novel art, high quality, clean lines. Scene: ${sceneDescription}`;

    // Using gemini-2.5-flash-image as requested for standard image generation
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: prompt,
      config: {
        imageConfig: {
            aspectRatio: "1:1"
        }
      }
    });

    // Extract image data
    if (response.candidates && response.candidates[0].content.parts) {
      for (const part of response.candidates[0].content.parts) {
        if (part.inlineData && part.inlineData.data) {
          return part.inlineData.data;
        }
      }
    }

    console.warn("No image data found in response");
    return null;

  } catch (error) {
    console.error("Error generating image:", error);
    return null;
  }
};