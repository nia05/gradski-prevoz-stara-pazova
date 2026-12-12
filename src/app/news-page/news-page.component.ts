import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';

import { NewsService } from '../core/news/news.service';
import { NewsCardComponent } from '../shared/news-card/news-card.component';
import { IconPath } from '../shared/icon-path.model';
import { HOME_LINK, NEWS_LIST_LINK } from '../app.routes.constants';
import { getNewsPageQueryParams } from '../app.routes.links';
import { FIRST_PAGE_NUMBER, NEWS_COUNT_PER_PAGE } from './news-page.constants';
import { getPaginationPages, toPageNumber } from './news-page.utils';

@Component({
  selector: 'app-news-page',
  imports: [RouterLink, NewsCardComponent],
  templateUrl: './news-page.component.html',
  styleUrl: './news-page.component.scss'
})
export class NewsPageComponent {
  readonly currentPageNumber = input(FIRST_PAGE_NUMBER, { alias: 'strana', transform: toPageNumber });

  private readonly newsList = inject(NewsService).newsList;

  protected readonly homeLink = HOME_LINK;
  protected readonly newsListLink = NEWS_LIST_LINK;
  protected readonly iconPath = IconPath;

  protected readonly pageCount = computed(
    () => Math.ceil(this.newsList().length / NEWS_COUNT_PER_PAGE)
  );
  private readonly firstNewsIndex = computed(
    () => (this.currentPageNumber() - 1) * NEWS_COUNT_PER_PAGE
  );
  protected readonly pageNews = computed(
    () => this.newsList().slice(this.firstNewsIndex(), this.firstNewsIndex() + NEWS_COUNT_PER_PAGE)
  );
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
