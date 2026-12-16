import { Routes } from '@angular/router';
import { HomePageComponent } from './home-page/home-page.component';
import { DeparturesPageComponent } from './departures-page/departures-page.component';

export const routes: Routes = [
  { path: '', component: HomePageComponent },
  { path: 'polasci', component: DeparturesPageComponent },
];
