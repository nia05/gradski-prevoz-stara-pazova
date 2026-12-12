import { Params } from '@angular/router';

export interface PaginationPage {
  number: number;
  queryParams: Params;
  isCurrent: boolean;
  hasEllipsisBefore: boolean;
}
