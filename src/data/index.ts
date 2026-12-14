import raw from './papers.json';
import type { Paper } from '../types';

export const PAPERS: Paper[] = raw as unknown as Paper[];
export const getPaper = (id: string): Paper | undefined => PAPERS.find((p) => p.id === id);
