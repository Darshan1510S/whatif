import { GoogleGenAI, Type } from "@google/genai";
import { PredictionResponse } from '../types';

// Initialize Gemini API client
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const responseSchema = {
  type: Type.OBJECT,
  properties: {
    positiveOutcome: {
      type: Type.STRING,
      description: "A detailed description of the best-case scenario.",
    },
    negativeOutcome: {
      type: Type.STRING,
      description: "A detailed description of the worst-case scenario or risks.",
    },
    unexpectedTwist: {
      type: Type.STRING,
      description: "A surprising or ironic turn of events that could happen.",
    },
    mostLikelyResult: {
      type: Type.STRING,
      description: "The most realistic and probable outcome based on current trends.",
    },
    strategicAdvice: {
      type: Type.STRING,
      description: "Actionable advice or strategy to navigate this scenario.",
    },
  },
  required: [
    "positiveOutcome",
    "negativeOutcome",
    "unexpectedTwist",
    "mostLikelyResult",
    "strategicAdvice",
  ],
};

export const predictScenario = async (scenario: string): Promise<PredictionResponse> => {
  try {
    const prompt = `Analyze the following scenario carefully: "${scenario}". 
    Provide a comprehensive prediction breaking down the potential future outcomes. 
    Be creative yet logical.`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: responseSchema,
        systemInstruction: "You are an expert futurist and strategic analyst. Your goal is to predict outcomes for user-provided scenarios with depth, clarity, and a touch of creativity.",
        temperature: 0.7,
      },
    });

    const jsonText = response.text;
    if (!jsonText) {
      throw new Error("No response received from Gemini.");
    }

    const parsed = JSON.parse(jsonText) as PredictionResponse;
    return parsed;
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw new Error("Failed to generate prediction. Please try again.");
  }
};
