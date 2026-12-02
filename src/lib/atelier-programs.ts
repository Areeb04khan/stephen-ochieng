export interface AtelierProgram {
  level: string;
  name: string;
  priceUsd: number;
  summary: string;
  audience: string;
  lessons: string[];
}

export const atelierPrograms: AtelierProgram[] = [
  {
    level: "Level One",
    name: "Basic English Skills",
    priceUsd: 100,
    summary: "Build a confident foundation for everyday English.",
    audience: "Beginners and lower-intermediate learners.",
    lessons: [
      "Listening and speaking practice",
      "Reading and guided writing",
      "Grammar and vocabulary development",
      "Pronunciation and everyday fluency",
      "Foundations of public speaking",
    ],
  },
  {
    level: "Level Two",
    name: "Advanced English Skills",
    priceUsd: 130,
    summary: "Refine your voice for academic and professional settings.",
    audience: "Upper-intermediate and advanced learners.",
    lessons: [
      "Advanced listening and critical reading",
      "Academic and professional writing",
      "Debate, negotiation and presentations",
      "Business and cross-cultural communication",
      "Research, argument and critical thinking",
    ],
  },
];

export const atelierServices = [
  {
    title: "Grammar & Language Skills",
    description: "Build clear sentences, a useful vocabulary, and a strong command of English structures.",
  },
  {
    title: "Academic & Professional Writing",
    description: "Shape essays, reports, proposals, articles, and polished correspondence.",
  },
  {
    title: "Public Speaking & Eloquence",
    description: "Develop stage confidence, persuasive delivery, voice control, and presence.",
  },
  {
    title: "Business English",
    description: "Communicate clearly in meetings, interviews, negotiations, and workplace settings.",
  },
  {
    title: "Conversational English",
    description: "Grow fluency and confidence in practical, everyday conversations.",
  },
  {
    title: "Critical Reading & Thinking",
    description: "Evaluate sources, organize ideas, and communicate thoughtful arguments.",
  },
];