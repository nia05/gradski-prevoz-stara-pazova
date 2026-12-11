import { Injectable, computed } from '@angular/core';
import { httpResource } from '@angular/common/http';

import { NewsResponse } from './news.model';
import { EMPTY_NEWS_RESPONSE, NEWS_URL } from './news.constants';

@Injectable({ providedIn: 'root' })
export class NewsService {
  private readonly newsResource = httpResource<NewsResponse>(() => NEWS_URL, {
    defaultValue: EMPTY_NEWS_RESPONSE
  });

  readonly newsList = computed(
    () => this.newsResource.value().news
  );
}
