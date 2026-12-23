import { Component, computed, inject } from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { NewsService } from '../../news/news.service';
import { NEWS_PATH } from '../../shared/constants/route-paths';
import { NewsArticle } from '../../shared/models/news.model';

@Component({
  selector: 'app-news-card',
  imports: [RouterLink, DatePipe],
  templateUrl: './news-card.component.html',
  styleUrl: './news-card.component.scss',
})
export class NewsCardComponent {
  private readonly newsService = inject(NewsService);

  readonly newsPath = NEWS_PATH;
  readonly latestNewsArticle = computed(() => {
    const newestFirst = [...this.newsService.newsArticles()].sort(
      (first: NewsArticle, second: NewsArticle) => second.date.localeCompare(first.date)
    );
    return newestFirst[0];
  });
}
