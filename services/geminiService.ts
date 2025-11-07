import { GoogleGenAI, Modality } from "@google/genai";
import type { Celebrity, ImageData, Interaction } from '../types';

const celebrityNameMap: Record<Celebrity, string> = {
  'Neymar': 'Neymar Jr.',
  'Messi': 'Lionel Messi',
  'Luan Santana': 'Luan Santana',
  'Marília Mendonça': 'Marília Mendonça'
};

function getInteractionText(interaction: Interaction): string {
    switch (interaction) {
        case 'hug':
            return 'hugging the person in the image. They should appear to be good friends posing for a photo together.';
        case 'carry':
            return 'carrying the person in their arms (no colo) in a friendly and playful way, as if for a fun photo.';
        default:
            return 'standing next to the person in the image.';
    }
}

export async function generateCelebrityImage(
  imageData: ImageData,
  celebrity: Celebrity,
  interaction: Interaction,
): Promise<string> {
  // This function assumes `process.env.API_KEY` is set in the environment
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    throw new Error("API key is not configured. Please set the API_KEY environment variable.");
  }
  const ai = new GoogleGenAI({ apiKey });

  const celebrityFullName = celebrityNameMap[celebrity];
  let prompt: string;

  if (celebrity === 'Marília Mendonça') {
    const interactionText = interaction === 'hug' ? 'a warm, heartfelt hug' : 'a gentle carry (no colo)';
    prompt = `Create a beautiful and realistic photo edit that brings the person from the uploaded image together with the beloved singer ${celebrityFullName}. The interaction should be ${interactionText}, portrayed as a cherished memory. ${celebrityFullName} should be dressed in a beautiful, casual outfit. The final image should be seamless, with matching lighting, shadows, and overall style to make the moment look incredibly real and touching.`;
  } else {
    const interactionText = getInteractionText(interaction);
    prompt = `Realistically edit this photo to include ${celebrityFullName} ${interactionText} The celebrity should be dressed in casual or smart-casual clothing, not a football uniform or stage costume. Ensure the final image is seamless by matching the lighting, shadows, and overall style of the original photo, making the interaction look natural and authentic.`;
  }
  
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          {
            inlineData: {
              data: imageData.base64,
              mimeType: imageData.mimeType,
            },
          },
          {
            text: prompt,
          },
        ],
      },
      config: {
          responseModalities: [Modality.IMAGE],
      },
    });

    const firstPart = response.candidates?.[0]?.content?.parts?.[0];

    if (firstPart && firstPart.inlineData) {
      const base64ImageBytes: string = firstPart.inlineData.data;
      const mimeType = firstPart.inlineData.mimeType;
      return `data:${mimeType};base64,${base64ImageBytes}`;
    } else {
      throw new Error('Image generation failed: No image data received from the API.');
    }
  } catch (error) {
    console.error("Gemini API call failed:", error);
    // You can add more specific error handling here based on the error type
    throw new Error('Failed to generate image. The API may be busy or the request may have been blocked.');
  }
}