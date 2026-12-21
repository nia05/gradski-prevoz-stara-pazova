import { Component, computed, inject } from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { NewsService } from '../../news/news.service';
import { NEWS_PATH } from '../../shared/constants/route-paths';

@Component({
  selector: 'app-news-card',
  imports: [RouterLink, DatePipe],
  templateUrl: './news-card.component.html',
  styleUrl: './news-card.component.scss',
})
export class NewsCardComponent {
  private readonly newsService = inject(NewsService);

  readonly newsPath = NEWS_PATH;
  readonly latestNewsArticle = computed(() =>
    [...this.newsService.newsArticles()].sort((first, second) => second.date.localeCompare(first.date))[0],
  );
}
