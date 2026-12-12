import { Component, computed, inject, input, numberAttribute } from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';

import { NewsService } from '../core/news/news.service';
import { NewsContentType } from '../core/news/news.model';
import { NEWS_DATE_FORMAT } from '../core/news/news.constants';
import { IconPath } from '../shared/icon-path.model';
import { NEWS_LIST_LINK } from '../app.routes.constants';

@Component({
  selector: 'app-news-item-page',
  imports: [RouterLink, DatePipe],
  templateUrl: './news-item-page.component.html',
  styleUrl: './news-item-page.component.scss'
})
export class NewsItemPageComponent {
  readonly newsId = input.required({ transform: numberAttribute });

  private readonly newsList = inject(NewsService).newsList;

  protected readonly newsListLink = NEWS_LIST_LINK;
  protected readonly newsDateFormat = NEWS_DATE_FORMAT;
  protected readonly newsContentType = NewsContentType;
  protected readonly iconPath = IconPath;

  protected readonly news = computed(
    () => this.newsList().find(
      news => news.id === this.newsId()
    )
  );
}
