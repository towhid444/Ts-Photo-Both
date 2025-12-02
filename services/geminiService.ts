import { GoogleGenAI } from "@google/genai";
import { Profession } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

/**
 * Generates a professional avatar using Gemini 2.5 Flash Image model.
 * It performs an image-to-image transformation based on the prompt.
 */
export const generateAvatar = async (
  imageBase64: string,
  profession: Profession,
  selectedModifiers: string[]
): Promise<string> => {
  
  if (!profession) throw new Error("Invalid profession selected");

  // Construct the full prompt
  let prompt = profession.promptDetailed.replace('{USE_UPLOADED_IMAGE}', '');
  
  // Append modifiers
  if (selectedModifiers.length > 0) {
    prompt += ` Additional requirements: ${selectedModifiers.join(', ')}.`;
  }

  // Ensure the face preservation command is reinforced at the end
  prompt += " Important: Preserve the person's face and identity exactly.";

  try {
    // The API expects the base64 string without the data URL prefix
    const base64Data = imageBase64.replace(/^data:image\/(png|jpeg|jpg|webp);base64,/, '');
    
    // Attempt to detect mimeType from the original string, default to png if not found
    const mimeMatch = imageBase64.match(/^data:(image\/[a-zA-Z]+);base64,/);
    const mimeType = mimeMatch ? mimeMatch[1] : 'image/png';

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          {
            text: prompt,
          },
          {
            inlineData: {
              data: base64Data,
              mimeType: mimeType,
            },
          },
        ],
      },
      // Config for generation
      config: {
        // Higher count generated images usually not supported well in single generateContent call for edits, 
        // sticking to default 1 via generateContent standard flow.
        // gemini-2.5-flash-image does not support responseMimeType
      }
    });

    // Extract image from response
    // The response might contain text (if model refused) or inlineData (if successful)
    // We need to iterate parts.
    if (response.candidates && response.candidates[0].content.parts) {
      for (const part of response.candidates[0].content.parts) {
        if (part.inlineData && part.inlineData.data) {
          return `data:image/png;base64,${part.inlineData.data}`;
        }
      }
    }
    
    // If no image found, check for text (usually a refusal or error explanation)
    const textPart = response.candidates?.[0]?.content?.parts?.find(p => p.text);
    if (textPart && textPart.text) {
      throw new Error(`AI Model Message: ${textPart.text}`);
    }

    throw new Error("No image was generated. Please try a different photo or prompt.");

  } catch (error: any) {
    console.error("Gemini API Error:", error);
    throw new Error(error.message || "Failed to generate image.");
  }
};
