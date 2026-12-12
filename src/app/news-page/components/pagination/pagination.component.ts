import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';

import { IconPath } from '../../../shared/icon-path.model';
import { NEWS_LIST_LINK } from '../../../app.routes.constants';
import { getNewsPageQueryParams } from '../../../app.routes.links';
import { FIRST_PAGE_NUMBER } from '../../news-page.constants';
import { getPaginationPages } from './pagination.utils';

@Component({
  selector: 'app-pagination',
  imports: [RouterLink],
  templateUrl: './pagination.component.html',
  styleUrl: './pagination.component.scss'
})
export class PaginationComponent {
  readonly currentPageNumber = input.required<number>();
  readonly pageCount = input.required<number>();

  protected readonly newsListLink = NEWS_LIST_LINK;
  protected readonly iconPath = IconPath;

  protected readonly paginationPages = computed(
    () => getPaginationPages(this.currentPageNumber(), this.pageCount())
  );
  protected readonly hasPreviousPage = computed(
    () => this.currentPageNumber() > FIRST_PAGE_NUMBER
  );
  protected readonly previousPageQueryParams = computed(
    () => getNewsPageQueryParams(this.currentPageNumber() - 1)
  );
  protected readonly hasNextPage = computed(
    () => this.currentPageNumber() < this.pageCount()
  );
  protected readonly nextPageQueryParams = computed(
    () => getNewsPageQueryParams(this.currentPageNumber() + 1)
  );
}
