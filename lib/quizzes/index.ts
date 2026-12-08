import type { QuizConfig } from "../types";
import { introvertVsExtrovertQuiz } from "./introvert-vs-extrovert";
import { attachmentStyleQuiz } from "./attachment-style";
import { conflictStyleQuiz } from "./conflict-style";
import { communicationStyleQuiz } from "./communication-style";
import { loveStyleQuiz } from "./love-style";
import { friendshipStyleQuiz } from "./friendship-style";
import { leadershipStyleQuiz } from "./leadership-style";
import { learningStyleQuiz } from "./learning-style";
import { workStyleQuiz } from "./work-style";
import { decisionMakingStyleQuiz } from "./decision-making-style";
import { animalPersonalityQuiz } from "./animal-personality";
import { sevenSinsQuiz } from "./seven-sins";
import { mentalAgeQuiz } from "./mental-age";
import { superpowerQuiz } from "./superpower";
import { emoQuiz } from "./emo";
import { stressQuiz } from "./stress";

export const QUIZZES: QuizConfig[] = [
  introvertVsExtrovertQuiz,
  attachmentStyleQuiz,
  conflictStyleQuiz,
  communicationStyleQuiz,
  loveStyleQuiz,
  friendshipStyleQuiz,
  leadershipStyleQuiz,
  learningStyleQuiz,
  workStyleQuiz,
  decisionMakingStyleQuiz,
  animalPersonalityQuiz,
  sevenSinsQuiz,
  mentalAgeQuiz,
  superpowerQuiz,
  emoQuiz,
  stressQuiz,
];

export function getQuiz(slug: string): QuizConfig | undefined {
  return QUIZZES.find((q) => q.slug === slug);
}
