import { Routes } from '@angular/router';
import { HomePageComponent } from './home-page/home-page.component';
import { DeparturesPageComponent } from './departures-page/departures-page.component';
import { DEPARTURES_ROUTE_PATH } from './departures-page/departures-route';
import { LineNetworkPageComponent } from './line-network-page/line-network-page.component';
import { LINE_NETWORK_LINE_ROUTE_PATH, LINE_NETWORK_PATH } from './line-network-page/line-network-route';
import { NewsPageComponent } from './news-page/news-page.component';
import { NewsArticlePageComponent } from './news-article-page/news-article-page.component';
import { NEWS_ARTICLE_ROUTE_PATH, NEWS_PATH } from './news-page/news-route';

export const routes: Routes = [
  { path: '', component: HomePageComponent },
  { path: DEPARTURES_ROUTE_PATH, component: DeparturesPageComponent },
  { path: LINE_NETWORK_PATH, component: LineNetworkPageComponent },
  { path: LINE_NETWORK_LINE_ROUTE_PATH, component: LineNetworkPageComponent },
  { path: NEWS_PATH, component: NewsPageComponent },
  { path: NEWS_ARTICLE_ROUTE_PATH, component: NewsArticlePageComponent },
];
