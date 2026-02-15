
export interface InterviewAnswers {
  [key: number]: string;
}

export interface EbookContent {
  titles: string[];
  cover: {
    title: string;
    subtitle: string;
    author: string;
    visualStyle: string;
    imagePlaceholder: string;
  };
  chapters: {
    title: string;
    content: string;
    imageSuggestion?: string;
  }[];
  summary: string[];
}

export const INTERVIEW_QUESTIONS = [
  "Qual seu nome e sobrenome?",
  "Qual sua especialidade principal?",
  "Quanto tempo de profissão você possui?",
  "Conte sua história de forma resumida (Quem sou eu).",
  "Quais os principais desafios que você enfrentou no início ou durante a carreira?",
  "Quais foram suas grandes superações profissionais?",
  "O que exatamente você ensina (sua técnica ou método)?",
  "Qual resultado prático o aluno terá ao aplicar o que você ensina?",
  "Qual a grande transformação prometida por este conhecimento?",
  "Para quem é indicado este procedimento ou técnica?",
  "Qual o nível do público-alvo (iniciante, intermediário ou avançado)?",
  "Qual o tempo médio de execução do procedimento?",
  "Quais produtos são utilizados?",
  "Quais acessórios são necessários?",
  "Quais equipamentos são indispensáveis?",
  "Descreva o passo a passo detalhado do procedimento.",
  "Quais os cuidados importantes que devem ser tomados?",
  "Quais os erros mais comuns cometidos por quem está começando?",
  "Quais as suas melhores dicas profissionais (pulos do gato)?",
  "Quais os diferenciais da sua técnica em relação ao mercado?",
  "Qual o mercado atual que essa técnica atende?",
  "Qual seu principal objetivo com este e-book?",
  "Qual sua mensagem final para os leitores?",
  "Deseja incluir uma foto pessoal na capa? (sim/não)",
  "Deseja incluir uma foto do procedimento no e-book? (sim/não)"
];
