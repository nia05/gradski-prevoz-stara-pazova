import { Routes } from '@angular/router';

import { LandingPageComponent } from './landing-page/landing-page.component';
import { BusStopPageComponent } from './bus-stop-page/bus-stop-page.component';
import { NewsListPageComponent } from './news-list-page/news-list-page.component';
import { APP_TITLE, BUS_STOP_PATH, HOME_PATH, NEWS_PATH, UNKNOWN_PATH } from './app.routes.constants';

export const routes: Routes = [
  { path: HOME_PATH, component: LandingPageComponent, title: APP_TITLE },
  { path: BUS_STOP_PATH, component: BusStopPageComponent, title: APP_TITLE },
  { path: NEWS_PATH, component: NewsListPageComponent, title: APP_TITLE },
  { path: UNKNOWN_PATH, redirectTo: HOME_PATH },
];
