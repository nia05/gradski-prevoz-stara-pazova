import { Routes } from '@angular/router';

import { LandingPageComponent } from './landing-page/landing-page.component';
import { APP_TITLE, HOME_PATH, UNKNOWN_PATH } from './app.routes.constants';

export const routes: Routes = [
  { path: HOME_PATH, component: LandingPageComponent, title: APP_TITLE },
  { path: UNKNOWN_PATH, redirectTo: HOME_PATH },
];
