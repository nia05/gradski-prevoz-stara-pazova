import { numberAttribute } from '@angular/core';

import { FIRST_PAGE_NUMBER } from './news-page.constants';

export function toPageNumber(value: string | undefined): number {
  return numberAttribute(value, FIRST_PAGE_NUMBER);
}
