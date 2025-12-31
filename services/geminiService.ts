
import { GoogleGenAI, Type } from "@google/genai";
import { Feedback, AIInsight } from "../types.ts";

export async function generateVideoInsights(videoId: string, feedbacks: Feedback[]): Promise<AIInsight | null> {
  if (feedbacks.length === 0) return null;

  // Use the API Key from process.env at call time
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

  const feedbackText = feedbacks
    .map(f => `- [Rating: ${f.rating}] Feedback: ${f.comment}`)
    .join('\n');

  const prompt = `
    Analyze the following viewer feedback for video with ID: ${videoId}. 
    Provide a concise executive summary, classify the overall sentiment as positive, neutral, or negative,
    extract key points mentioned by users, and generate actionable insights for the content creator.

    User Feedback Data:
    ${feedbackText}
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            summary: { type: Type.STRING },
            sentiment: { 
              type: Type.STRING,
              description: "Must be 'positive', 'neutral', or 'negative'"
            },
            keyPoints: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            actionableInsights: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            }
          },
          required: ["summary", "sentiment", "keyPoints", "actionableInsights"]
        }
      }
    });

    const text = response.text;
    if (!text) return null;
    
    const result = JSON.parse(text);
    return {
      videoId,
      summary: result.summary,
      sentiment: result.sentiment as any,
      keyPoints: result.keyPoints,
      actionableInsights: result.actionableInsights,
      lastUpdated: Date.now()
    };
  } catch (error) {
    console.error("Error generating insights with Gemini:", error);
    return null;
  }
}
