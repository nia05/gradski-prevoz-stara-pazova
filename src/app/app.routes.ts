import { Routes } from '@angular/router';

import { LandingPageComponent } from './landing-page/landing-page.component';
import { BusStopPageComponent } from './bus-stop-page/bus-stop-page.component';
import { NewsPageComponent } from './news-page/news-page.component';
import { NewsItemPageComponent } from './news-item-page/news-item-page.component';
import { APP_TITLE, BUS_STOP_PATH, HOME_PATH, NEWS_ITEM_PATH, NEWS_PATH, UNKNOWN_PATH } from './app.routes.constants';

export const routes: Routes = [
  { path: HOME_PATH, component: LandingPageComponent, title: APP_TITLE },
  { path: BUS_STOP_PATH, component: BusStopPageComponent, title: APP_TITLE },
  { path: NEWS_PATH, component: NewsPageComponent, title: APP_TITLE },
  { path: NEWS_ITEM_PATH, component: NewsItemPageComponent, title: APP_TITLE },
  { path: UNKNOWN_PATH, redirectTo: HOME_PATH },
];
