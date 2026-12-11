import { Component } from '@angular/core';

import { BusStopTimetableFormComponent } from './components/bus-stop-timetable-form/bus-stop-timetable-form.component';
import { LineNetworkCardComponent } from './components/line-network-card/line-network-card.component';
import { NewsSectionComponent } from './components/news-section/news-section.component';

@Component({
  selector: 'app-landing-page',
  imports: [BusStopTimetableFormComponent, LineNetworkCardComponent, NewsSectionComponent],
  templateUrl: './landing-page.component.html',
  styleUrl: './landing-page.component.scss'
})
export class LandingPageComponent {}
