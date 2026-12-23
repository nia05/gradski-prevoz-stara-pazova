import { CIRCULAR_DIRECTION_LABEL, DIRECTION_CODE, DirectionCode } from '../constants/direction';
import { SERBIAN_LATIN_LOCALE_ID } from '../constants/locale';
import { DirectionOption } from '../models/direction-option.model';
import { LineOption } from '../models/line-option.model';

const ACCENT_MARKS = /[\u0300-\u036f]/g;
const NOT_LETTER_OR_DIGIT = /[^a-z0-9]+/g;

export function createDirectionOptions(lineOption: LineOption | null): DirectionOption[] {
  const directionLabels = lineOption?.directionLabels;
  if (!directionLabels) {
    return [createDirectionOption(DIRECTION_CODE.circular, CIRCULAR_DIRECTION_LABEL)];
  }
  return [
    createDirectionOption(DIRECTION_CODE.forward, directionLabels.forward),
    createDirectionOption(DIRECTION_CODE.reverse, directionLabels.reverse),
  ];
}

function createDirectionOption(
  code: DirectionCode,
  label: string
): DirectionOption {
  return { code, label, slug: createSlug(label) };
}

function createSlug(text: string): string {
  return text
    .toLocaleLowerCase(SERBIAN_LATIN_LOCALE_ID)
    .replace(/đ/g, 'dj')
    .normalize('NFD')
    .replace(ACCENT_MARKS, '')
    .replace(NOT_LETTER_OR_DIGIT, '-');
}
