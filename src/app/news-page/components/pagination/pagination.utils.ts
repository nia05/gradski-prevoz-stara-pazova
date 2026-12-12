import { getNewsPageQueryParams } from '../../../app.routes.links';
import { FIRST_PAGE_NUMBER } from '../../news-page.constants';
import { PaginationPage } from './pagination.model';
import { VISIBLE_PAGES_ON_EACH_SIDE } from './pagination.constants';

export function getPaginationPages(currentPageNumber: number, pageCount: number): PaginationPage[] {
  const visiblePageNumbers = getVisiblePageNumbers(currentPageNumber, pageCount);

  return visiblePageNumbers.map(pageNumber => {
    const isFirstPage = pageNumber === FIRST_PAGE_NUMBER;
    const isPreviousPageVisible = visiblePageNumbers.includes(pageNumber - 1);

    return {
      number: pageNumber,
      queryParams: getNewsPageQueryParams(pageNumber),
      isCurrent: pageNumber === currentPageNumber,
      hasEllipsisBefore: !isFirstPage && !isPreviousPageVisible,
    };
  });
}

function getVisiblePageNumbers(currentPageNumber: number, pageCount: number): number[] {
  const visiblePageNumbers: number[] = [];

  for (let pageNumber = FIRST_PAGE_NUMBER; pageNumber <= pageCount; pageNumber++) {
    const isFirstPage = pageNumber === FIRST_PAGE_NUMBER;
    const isLastPage = pageNumber === pageCount;
    const isInVisibleRangeAroundCurrentPage = Math.abs(pageNumber - currentPageNumber) <= VISIBLE_PAGES_ON_EACH_SIDE;

    if (isFirstPage || isLastPage || isInVisibleRangeAroundCurrentPage) {
      visiblePageNumbers.push(pageNumber);
    }
  }

  return visiblePageNumbers;
}
