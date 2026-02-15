
import { GoogleGenAI, Type } from "@google/genai";
import { InterviewAnswers, EbookContent } from "./types";

export const generateEbook = async (answers: InterviewAnswers): Promise<EbookContent> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || "" });
  
  const prompt = `
    Aja como um Arquiteto Editorial sênior. Transforme as seguintes respostas de entrevista em um e-book técnico de altíssimo nível, didático e profissional.
    
    Respostas da Entrevista:
    ${Object.entries(answers).map(([key, val]) => `Q${key}: ${val}`).join('\n')}

    INSTRUÇÕES:
    1. Gere 5 sugestões de nomes profissionais para o e-book.
    2. Estruture o e-book em 10 capítulos específicos: Capa, Apresentação, Autoridade, Fundamentos, Materiais, Passo a passo, Técnica avançada, Dicas, Erros comuns e Finalização.
    3. Reescreva o conteúdo em linguagem editorial fluida (não use formato pergunta/resposta).
    4. Cada capítulo deve ser denso, profissional e pronto para leitura, simulando um conteúdo de 30 páginas no total.
    5. O tom deve ser inspirador, porém técnico e autoritário.
    
    Retorne os dados no formato JSON especificado.
  `;

  const response = await ai.models.generateContent({
    model: 'gemini-3-pro-preview',
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          titles: { 
            type: Type.ARRAY, 
            items: { type: Type.STRING },
            description: "5 sugestões de nomes para o e-book"
          },
          cover: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              subtitle: { type: Type.STRING },
              author: { type: Type.STRING },
              visualStyle: { type: Type.STRING },
              imagePlaceholder: { type: Type.STRING }
            },
            required: ["title", "subtitle", "author", "visualStyle", "imagePlaceholder"]
          },
          chapters: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                title: { type: Type.STRING },
                content: { type: Type.STRING, description: "Conteúdo editorial rico e detalhado do capítulo" },
                imageSuggestion: { type: Type.STRING }
              },
              required: ["title", "content"]
            }
          },
          summary: {
            type: Type.ARRAY,
            items: { type: Type.STRING }
          }
        },
        required: ["titles", "cover", "chapters", "summary"]
      },
      thinkingConfig: { thinkingBudget: 4000 }
    }
  });

  try {
    return JSON.parse(response.text || "{}");
  } catch (e) {
    console.error("Failed to parse Gemini response", e);
    throw new Error("Erro ao gerar o conteúdo do e-book.");
  }
};
