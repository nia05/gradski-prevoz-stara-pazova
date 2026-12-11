import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';

import { NewsService } from '../../../core/news/news.service';
import { NEWS_LIST_LINK } from '../../../app.routes.constants';
import { NewsCardComponent } from '../../../shared/news-card/news-card.component';
import { NEWS_COUNT_ON_HOME_PAGE } from './news-section.constants';

@Component({
  selector: 'app-news-section',
  imports: [RouterLink, NewsCardComponent],
  templateUrl: './news-section.component.html',
  styleUrl: './news-section.component.scss'
})
export class NewsSectionComponent {
  private readonly newsList = inject(NewsService).newsList;

  protected readonly newsListLink = NEWS_LIST_LINK;

  protected readonly homePageNews = computed(
    () => this.newsList().slice(0, NEWS_COUNT_ON_HOME_PAGE)
  );
}
