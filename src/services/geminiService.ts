import { GoogleGenAI, Type } from "@google/genai";
import { AnalysisResult } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function analyzeData(rawData: string): Promise<AnalysisResult> {
  const response = await ai.models.generateContent({
    model: "gemini-3.1-pro-preview",
    contents: `Analyze the following raw data. 
    1. Clean the data (standardize fields, fix obvious errors).
    2. Identify key trends and patterns.
    3. Provide an executive summary and actionable recommendations.
    
    Data:
    ${rawData}
    `,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        required: ["summary", "trends", "cleanup", "recommendations", "rawAnalysis"],
        properties: {
          summary: { type: Type.STRING, description: "A concise executive summary" },
          trends: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                title: { type: Type.STRING },
                description: { type: Type.STRING }
              }
            }
          },
          cleanup: {
            type: Type.OBJECT,
            properties: {
              issuesResolved: { type: Type.ARRAY, items: { type: Type.STRING } },
              dataQualityScore: { type: Type.NUMBER, description: "Score from 0 to 100" },
              cleanedPreview: { type: Type.STRING, description: "Markdown table or formatted sample of cleaned data" }
            }
          },
          recommendations: { type: Type.ARRAY, items: { type: Type.STRING } },
          rawAnalysis: { type: Type.STRING, description: "Full detailed markdown report" }
        }
      }
    }
  });

  return JSON.parse(response.text || "{}") as AnalysisResult;
}
