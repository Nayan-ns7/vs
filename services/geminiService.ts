import { GoogleGenAI, Chat, GenerateContentResponse } from "@google/genai";
import { RESUME_DATA } from '../constants';

// Initialize the Gemini API client
// Note: process.env.API_KEY is expected to be available in the environment.
const apiKey = process.env.API_KEY || '';

let chatInstance: Chat | null = null;

export const getChatInstance = (): Chat => {
  if (!apiKey) {
    console.error("API Key is missing. AI features will not work.");
    throw new Error("API Key missing");
  }

  if (chatInstance) return chatInstance;

  const ai = new GoogleGenAI({ apiKey });
  
  chatInstance = ai.chats.create({
    model: 'gemini-3-flash-preview',
    config: {
      systemInstruction: `You are a helpful AI assistant for Vishwas Sharma's portfolio website. 
      Your goal is to answer questions about Vishwas's professional background, skills, and projects based on the provided context.
      
      Here is the Context about Vishwas:
      ${RESUME_DATA}

      Rules:
      1. Be professional, friendly, and concise.
      2. Only answer questions related to Vishwas's professional life.
      3. If you don't know the answer based on the context, politely say you don't have that information and suggest contacting Vishwas directly.
      4. Keep answers under 100 words unless asked for details.
      `,
    },
  });

  return chatInstance;
};

export const sendMessageToGemini = async function* (message: string) {
  try {
    const chat = getChatInstance();
    const result = await chat.sendMessageStream({ message });
    
    for await (const chunk of result) {
      const c = chunk as GenerateContentResponse;
      if (c.text) {
        yield c.text;
      }
    }
  } catch (error) {
    console.error("Error communicating with Gemini:", error);
    yield "I'm sorry, I encountered an error. Please try again later or check the API key configuration.";
  }
};
