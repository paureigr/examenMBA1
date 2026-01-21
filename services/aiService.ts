import { GoogleGenAI, Type } from "@google/genai";
import { KNOWLEDGE_BASE_SUMMARY } from '../constants';
import { Question, QuestionType, Difficulty } from '../types';

export class AIService {
  private ai: GoogleGenAI;
  private modelId = 'gemini-2.5-flash';

  constructor() {
    this.ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  }

  async generateQuestion(topic?: string, type?: string): Promise<Question> {
    const topicPrompt = topic ? `Tema específico solicitado: ${topic}.` : '';
    const typePrompt = type ? `Tipo de pregunta preferido (intentar seguir este estilo): ${type}.` : '';

    const prompt = `
      Actúa como un profesor experto en Finanzas del MBA.
      Genera una pregunta de examen tipo test única y desafiante basada en el siguiente contexto:
      ${KNOWLEDGE_BASE_SUMMARY}
      
      ${topicPrompt}
      ${typePrompt}
      
      Si el tipo solicitado es "math", genera un problema numérico (VAN, TIR, Ratios, Interés) con opciones numéricas.
      Si es "theory", una pregunta conceptual.
      
      La salida DEBE ser un objeto JSON válido.
    `;

    try {
      const response = await this.ai.models.generateContent({
        model: this.modelId,
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              type: { type: Type.STRING, enum: ["theory", "math"] },
              text: { type: Type.STRING },
              options: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    id: { type: Type.STRING },
                    text: { type: Type.STRING }
                  },
                  required: ["id", "text"]
                }
              },
              correctOptionId: { type: Type.STRING },
              explanation: { type: Type.STRING },
              difficulty: { type: Type.STRING, enum: ["Fácil", "Medio", "Difícil"] },
              topic: { type: Type.STRING }
            },
            required: ["type", "text", "options", "correctOptionId", "explanation", "difficulty", "topic"]
          }
        }
      });

      const jsonStr = response.text;
      if (!jsonStr) throw new Error("No response from AI");
      
      const data = JSON.parse(jsonStr);
      
      if (!data.options || !Array.isArray(data.options)) {
         throw new Error("Invalid response format: options missing");
      }

      return {
        id: `ai_${Date.now()}`,
        ...data
      };

    } catch (error) {
      console.error("Error generating question:", error);
      return this.getFallbackQuestion();
    }
  }

  // Generates a batch of questions (e.g. 5) for a full test
  async generateExamBatch(count: number = 5): Promise<Question[]> {
    const prompt = `
      Actúa como un profesor experto en Finanzas del MBA.
      Genera ${count} preguntas de examen tipo test variadas (Teoría y Práctica) basadas en:
      ${KNOWLEDGE_BASE_SUMMARY}
      
      Debes cubrir diferentes temas (Análisis, Valoración, Mercados).
      
      La salida DEBE ser un ARRAY JSON de objetos.
    `;

    try {
      const response = await this.ai.models.generateContent({
        model: this.modelId,
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.ARRAY,
            items: {
                type: Type.OBJECT,
                properties: {
                  type: { type: Type.STRING, enum: ["theory", "math"] },
                  text: { type: Type.STRING },
                  options: {
                    type: Type.ARRAY,
                    items: {
                      type: Type.OBJECT,
                      properties: {
                        id: { type: Type.STRING },
                        text: { type: Type.STRING }
                      },
                      required: ["id", "text"]
                    }
                  },
                  correctOptionId: { type: Type.STRING },
                  explanation: { type: Type.STRING },
                  difficulty: { type: Type.STRING, enum: ["Fácil", "Medio", "Difícil"] },
                  topic: { type: Type.STRING }
                },
                required: ["type", "text", "options", "correctOptionId", "explanation", "difficulty", "topic"]
            }
          }
        }
      });

      const jsonStr = response.text;
      if (!jsonStr) throw new Error("No response from AI");

      const data = JSON.parse(jsonStr);
      
      if (!Array.isArray(data)) throw new Error("AI did not return an array");

      return data.map((q: any, i: number) => ({
        id: `ai_batch_${Date.now()}_${i}`,
        ...q
      }));

    } catch (error) {
      console.error("Error generating exam batch:", error);
      // Return a mix of fallback and static if AI fails
      return [this.getFallbackQuestion()];
    }
  }

  private getFallbackQuestion(): Question {
    return {
        id: 'fallback',
        type: QuestionType.THEORY,
        topic: 'Error Handling',
        text: 'Hubo un error al generar la pregunta con IA. Verifica tu conexión o API Key.',
        options: [
          { id: 'a', text: 'Entendido' },
          { id: 'b', text: 'Reintentar' }
        ],
        correctOptionId: 'a',
        explanation: 'Error de comunicación con el servicio de IA.',
        difficulty: Difficulty.EASY
      };
  }
}

export const aiService = new AIService();