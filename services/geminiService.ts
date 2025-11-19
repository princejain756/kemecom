import { GoogleGenAI } from "@google/genai";

// Initialize the client
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getMarketInsights = async (): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: "Generate a short, professional 3-bullet point summary of the current Indian steel market trends for a trader dashboard. Focus on MS and SS prices and demand. Keep it realistic but fictional if needed.",
    });
    return response.text || "Market data currently unavailable.";
  } catch (error) {
    console.error("Error fetching market insights:", error);
    return "Unable to load market insights at this moment.";
  }
};

export const getAIAssistantResponse = async (userQuery: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `You are QuickSteel AI, a helpful assistant for a steel trading app. 
      User Query: "${userQuery}"
      
      Context:
      - The app sells Sheets, Rods, Pipes, TMT, etc.
      - We offer credit facilities (BNPL).
      - We have verified traders.
      
      Answer briefly and helpfully in under 50 words. If the user asks for a product, suggest searching for it.`,
    });
    return response.text || "I didn't catch that. Could you try asking about our steel grades?";
  } catch (error) {
    console.error("Error fetching AI response:", error);
    return "I'm having trouble connecting to the server.";
  }
};

export const analyzeCustomRequest = async (description: string): Promise<{ estimatedWeight: string, suggestedGrade: string }> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Analyze this steel custom order request: "${description}". 
      Return a JSON object with 'estimatedWeight' (string, e.g., "approx 50kg") and 'suggestedGrade' (string, e.g., "MS IS 2062"). 
      Output JSON only.`,
      config: {
        responseMimeType: "application/json"
      }
    });
    
    const jsonText = response.text;
    if (!jsonText) return { estimatedWeight: "Unknown", suggestedGrade: "General Steel" };
    
    return JSON.parse(jsonText);
  } catch (error) {
    return { estimatedWeight: "Calc pending", suggestedGrade: "Consult Trader" };
  }
};