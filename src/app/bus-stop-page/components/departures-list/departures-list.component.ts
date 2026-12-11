import { Component, input } from '@angular/core';

import { HourDepartures } from '../../bus-stop-page.model';

@Component({
  selector: 'app-departures-list',
  templateUrl: './departures-list.component.html',
  styleUrl: './departures-list.component.scss'
})
export class DeparturesListComponent {
  readonly departuresByHour = input.required<HourDepartures[]>();
  readonly isToday = input.required<boolean>();
  readonly currentTime = input.required<string>();
  readonly nextDepartureTime = input.required<string | undefined>();
}
