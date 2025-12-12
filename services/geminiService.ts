import { GoogleGenAI, GenerateContentResponse } from "@google/genai";

// Initialize Gemini Client
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const SYSTEM_INSTRUCTION = `You are the "Internet Cowboy" Security AI. 
Your goal is to educate users about cybersecurity, analyze potential threats in text/urls/phone numbers, 
and explain how the "Secure Keyboard" technology works (local processing, regex patterns).
Keep responses concise, professional, but with a slight "cyber-security expert" tone.
If analyzing a potential phishing URL or message, be cautious and always advise not to click/reply if unsure.`;

export const analyzeThreatWithGemini = async (input: string, type: 'URL' | 'PHONE' | 'TEXT'): Promise<string> => {
  try {
    const prompt = `Analyze this ${type} for potential security threats: "${input}". 
    Provide a risk assessment (Safe, Suspicious, Dangerous) and a brief explanation why.`;
    
    const response: GenerateContentResponse = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
      }
    });

    return response.text || "Could not analyze threat at this time.";
  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    return "Error contacting security intelligence server.";
  }
};

export const chatWithSecurityAdvisor = async (message: string, history: {role: string, parts: {text: string}[]}[]): Promise<string> => {
  try {
    const chat = ai.chats.create({
      model: 'gemini-2.5-flash',
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
      },
      history: history // Pass previous context if maintained
    });

    const response: GenerateContentResponse = await chat.sendMessage({ message });
    return response.text || "No response received.";
  } catch (error) {
    console.error("Gemini Chat Error:", error);
    return "Connection to Security Advisor interrupted.";
  }
};