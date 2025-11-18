import { GoogleGenAI, Type } from "@google/genai";
import { PRODUCTS } from "../constants";
import { StylistResponse } from "../types";

export const getStylistRecommendations = async (userQuery: string): Promise<StylistResponse> => {
  if (!process.env.API_KEY) {
    throw new Error("API Key is missing");
  }

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  const productContext = PRODUCTS.map(p => 
    `ID: ${p.id}, Name: ${p.name}, Description: ${p.description}, Tags: ${p.tags.join(', ')}`
  ).join('\n');

  const prompt = `
    You are "Sunny", a warm, boho-chic fashion stylist for the brand Natural Vibes.
    Your goal is to recommend products from the provided catalog based on the user's request.
    
    Catalog:
    ${productContext}

    User Request: "${userQuery}"

    Please select 1 to 4 products that best match the user's vibe, occasion, or need.
    Provide a short, fun, and encouraging reason why you picked each item.
    Also provide an overall comment from the stylist.
    
    Return the response in JSON format.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            recommendations: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  productId: { type: Type.STRING },
                  reasoning: { type: Type.STRING },
                },
                required: ['productId', 'reasoning']
              },
            },
            stylistComment: {
              type: Type.STRING,
            },
          },
          required: ['recommendations', 'stylistComment']
        },
      },
    });

    if (response.text) {
      return JSON.parse(response.text) as StylistResponse;
    } else {
      throw new Error("No response text from Gemini");
    }
  } catch (error) {
    console.error("Error fetching stylist recommendations:", error);
    throw error;
  }
};