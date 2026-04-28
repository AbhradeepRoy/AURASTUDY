import { GoogleGenAI, Type, GenerateContentResponse } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });

export interface Solution {
  subject: string;
  explanation: string;
  steps: string[];
  presentation: {
    title: string;
    content: string[];
    visualSuggestion: string;
  }[];
}

export const getDoubtSolution = async (input: string, imageBase64?: string): Promise<Solution> => {
  const model = "gemini-3.1-pro-preview";
  
  const prompt = `
    You are an expert academic tutor. Solve the following academic doubt.
    If an image is provided, analyze it carefully (handwriting, diagrams, equations, etc.).
    
    Query: ${input}
    
    Provide your output in valid JSON format matching this schema:
    {
      "subject": "string (e.g. Mathematics, Physics, History)",
      "explanation": "string (A detailed, clear explanation of the core concept)",
      "steps": ["string (Individual logical steps for the solution, presented as if for a video sequence)"],
      "presentation": [
        {
          "title": "string (Slide title)",
          "content": ["string (bullet point 1)..."],
          "visualSuggestion": "string (description of an illustration, diagram, or animation to show for this slide)"
        }
      ]
    }
    
    IMPORTANT: Be extremely accurate. If translation is requested, provide the explanation and steps in that language. 
    If the user asks for a 'video', make the 'steps' field a sequence of frames describing the action.
  `;

  const contents = imageBase64 ? {
    parts: [
      { text: prompt },
      { inlineData: { data: imageBase64.split(',')[1], mimeType: "image/jpeg" } }
    ]
  } : prompt;

  const result: GenerateContentResponse = await ai.models.generateContent({
    model,
    contents,
    config: {
      responseMimeType: "application/json"
    }
  });

  const text = result.text;
  if (!text) throw new Error("No response from AI");
  return JSON.parse(text);
};

export const getTutorResponse = async (tutorName: string, tutorStyle: string, history: any[], nextMessage: string) => {
  const model = "gemini-3-flash-preview";
  
  const result: GenerateContentResponse = await ai.models.generateContent({
    model,
    contents: [
      ...history,
      { role: 'user', parts: [{ text: nextMessage }] }
    ],
    config: {
      systemInstruction: `You are ${tutorName}. Your teaching style is: ${tutorStyle}. Help the student understand concepts deeply but simply. 
      If the user asks for a summary, a translation, or a narration, comply fully in your response.`
    }
  });

  return result.text || "I'm sorry, I couldn't generate a response.";
};
