import { DirectionCode } from '../constants/direction';
import { SERBIAN_LATIN_LOCALE_ID } from '../constants/locale';
import { DirectionOption } from '../models/direction-option.model';

export function createDirectionOption(code: DirectionCode, label: string): DirectionOption {
  return { code, label, slug: createSlug(label) };
}

function createSlug(text: string): string {
  return text
    .toLocaleLowerCase(SERBIAN_LATIN_LOCALE_ID)
    .replace(/đ/g, 'dj')
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-');
}
