import { Routes } from '@angular/router';
import { HomePageComponent } from './home-page/home-page.component';
import { DeparturesPageComponent } from './departures-page/departures-page.component';
import { DEPARTURES_ROUTE_PATH } from './departures-page/departures-route';

export const routes: Routes = [
  { path: '', component: HomePageComponent },
  { path: DEPARTURES_ROUTE_PATH, component: DeparturesPageComponent },
];
