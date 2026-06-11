import { Question } from '../types';
import { questions_1_30 } from './questions_1_30';
import { questions_31_60 } from './questions_31_60';
import { questions_61_90 } from './questions_61_90';
import { questions_91_126 } from './questions_91_126';

export const questions: Question[] = [
  ...questions_1_30,
  ...questions_31_60,
  ...questions_61_90,
  ...questions_91_126
];
