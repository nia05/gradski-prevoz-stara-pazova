import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';

import { NewsService } from '../core/news/news.service';
import { NewsCardComponent } from '../shared/news-card/news-card.component';
import { IconPath } from '../shared/icon-path.model';
import { HOME_LINK } from '../app.routes.constants';
import { PaginationComponent } from './components/pagination/pagination.component';
import { FIRST_PAGE_NUMBER, NEWS_COUNT_PER_PAGE } from './news-page.constants';
import { toPageNumber } from './news-page.utils';

@Component({
  selector: 'app-news-page',
  imports: [RouterLink, NewsCardComponent, PaginationComponent],
  templateUrl: './news-page.component.html',
  styleUrl: './news-page.component.scss'
})
export class NewsPageComponent {
  readonly currentPageNumber = input(FIRST_PAGE_NUMBER, { alias: 'strana', transform: toPageNumber });

  private readonly newsList = inject(NewsService).newsList;

  protected readonly homeLink = HOME_LINK;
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
}
