import { GoogleGenAI, Type } from '@google/genai';

export async function handler(event) {
  try {
    const { repo } = JSON.parse(event.body || '{}');
    const apiKey = process.env.GEMINI_API_KEY || '';
    if (!apiKey) {
      return { statusCode: 500, body: JSON.stringify({ error: 'Missing GEMINI_API_KEY' }) };
    }
    const ai = new GoogleGenAI({ apiKey });
    const prompt = `
      Analyze this GitHub repository based on its metadata:
      Name: ${repo?.name}
      Description: ${repo?.description || 'No description provided'}
      Language: ${repo?.language || 'Unknown'}
      Topics: ${(repo?.topics || []).join(', ') || 'None'}
      Stars: ${repo?.stargazers_count}
      Last Updated: ${repo?.updated_at}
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
      return { statusCode: 500, body: JSON.stringify({ error: 'AI response empty' }) };
    }
    return { statusCode: 200, body: response.text };
  } catch (e) {
    return { statusCode: 500, body: JSON.stringify({ error: 'Failed to analyze' }) };
  }
}
