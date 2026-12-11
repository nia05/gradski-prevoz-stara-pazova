import { BusLinesResponse } from './bus-lines.model';

export const BUS_LINES_URL = 'data/lines.json';

export const EMPTY_BUS_LINES_RESPONSE: BusLinesResponse = { lines: [] };

export const BUS_LINE_COLORS: Record<number, string> = {
  1: '#185fa5',
  2: '#0f6e56',
  3: '#993c1d',
  4: '#534ab7',
  5: '#993556',
  6: '#3b6d11',
  7: '#854f0b',
  8: '#5f5e5a',
};
