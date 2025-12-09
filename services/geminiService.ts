import { GoogleGenAI } from "@google/genai";

// Helper to ensure API key is selected for Veo
export const ensureVeoKey = async (): Promise<boolean> => {
  const w = window as any;
  if (w.aistudio && w.aistudio.hasSelectedApiKey) {
    const hasKey = await w.aistudio.hasSelectedApiKey();
    if (!hasKey) {
      try {
        await w.aistudio.openSelectKey();
        // Assume success to avoid race condition where hasSelectedApiKey might still return false immediately
        return true;
      } catch (e) {
        console.error("Key selection failed", e);
        return false;
      }
    }
    return true;
  }
  return true; // Fallback if not in the specific environment, assumes env var works
};

// Helper to convert File to Base64
export const fileToBase64 = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      const result = reader.result as string;
      // Remove data URL prefix (e.g. "data:image/jpeg;base64,")
      const base64 = result.split(',')[1];
      resolve(base64);
    };
    reader.onerror = (error) => reject(error);
  });
};

export const editImageWithGemini = async (base64Image: string, prompt: string, mimeType: string) => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          {
            inlineData: {
              data: base64Image,
              mimeType: mimeType,
            },
          },
          {
            text: prompt,
          },
        ],
      },
    });

    // Extract image from response
    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
    throw new Error("No image generated.");
  } catch (error) {
    console.error("Gemini Image Edit Error:", error);
    throw error;
  }
};

export const generateVideoWithVeo = async (base64Image: string, mimeType: string, prompt?: string) => {
  // Ensure we have the paid key for Veo
  const hasKey = await ensureVeoKey();
  if (!hasKey) throw new Error("API Key selection is required for Veo.");

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  try {
    let operation = await ai.models.generateVideos({
      model: 'veo-3.1-fast-generate-preview',
      prompt: prompt || "Animate this food to look delicious and steaming hot.",
      image: {
        imageBytes: base64Image,
        mimeType: mimeType,
      },
      config: {
        numberOfVideos: 1,
        resolution: '720p',
        aspectRatio: '16:9'
      }
    });

    while (!operation.done) {
      await new Promise(resolve => setTimeout(resolve, 5000)); // Poll every 5s
      operation = await ai.operations.getVideosOperation({operation: operation});
    }

    const videoUri = operation.response?.generatedVideos?.[0]?.video?.uri;
    if (!videoUri) throw new Error("Video generation failed.");

    // Fetch the actual video blob
    const response = await fetch(`${videoUri}&key=${process.env.API_KEY}`);
    const blob = await response.blob();
    return URL.createObjectURL(blob);

  } catch (error) {
    console.error("Veo Video Gen Error:", error);
    throw error;
  }
};
