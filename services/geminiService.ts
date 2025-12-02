import { GoogleGenAI, Type } from "@google/genai";
import { AIAnalysisResult, GithubRepo } from "../types";

const apiKey = process.env.API_KEY || '';
const ai = apiKey ? new GoogleGenAI({ apiKey }) : null;

export const analyzeRepository = async (repo: GithubRepo): Promise<AIAnalysisResult> => {
  try {
    const resp = await fetch('/.netlify/functions/analyze', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ repo })
    });
    if (resp.ok) {
      return await resp.json();
    }
  } catch {}

  if (!ai) {
    throw new Error('AI service unavailable');
  }

  const prompt = `
    Analyze this GitHub repository based on its metadata:
    Name: ${repo.name}
    Description: ${repo.description || 'No description provided'}
    Language: ${repo.language || 'Unknown'}
    Topics: ${repo.topics.join(', ') || 'None'}
    Stars: ${repo.stargazers_count}
    Last Updated: ${repo.updated_at}
    
    Provide a creative technical insight.
  `;

  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash',
    contents: prompt,
    config: {
      responseMimeType: 'application/json',
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          tagline: { type: Type.STRING },
          summary: { type: Type.STRING },
          techStackAnalysis: { type: Type.STRING },
          improvementTips: { type: Type.ARRAY, items: { type: Type.STRING } },
          difficultyLevel: { type: Type.STRING, enum: ['Beginner', 'Intermediate', 'Advanced'] }
        },
        required: ['tagline', 'summary', 'techStackAnalysis', 'improvementTips', 'difficultyLevel']
      }
    }
  });

  if (!response.text) {
    throw new Error('Failed to generate analysis');
  }
  return JSON.parse(response.text) as AIAnalysisResult;
};
