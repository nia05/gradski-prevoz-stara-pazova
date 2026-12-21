import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';
import { NewsArticle, NewsFeed } from '../shared/models/news.model';
import { NEWS_URL } from '../shared/constants/data-urls';

@Injectable({ providedIn: 'root' })
export class NewsService {
  private readonly http = inject(HttpClient);

  readonly newsArticles = toSignal(
    this.http.get<NewsFeed>(NEWS_URL).pipe(
      map((newsFeed) => newsFeed.news)),
      { initialValue: [] as NewsArticle[] },
  );
}
