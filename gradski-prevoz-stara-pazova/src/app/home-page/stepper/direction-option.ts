import { DirectionCode } from '../../timetable/timetable.model';

export const CIRCULAR_DIRECTION_LABEL = 'Kružna';

export interface DirectionOption {
  code: DirectionCode;
  label: string;
  slug: string;
}

export function createDirectionOption(code: DirectionCode, label: string): DirectionOption {
  return { code, label, slug: createSlug(label) };
}

function createSlug(text: string): string {
  return text
    .toLocaleLowerCase('sr')
    .replace(/đ/g, 'dj')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-');
}
