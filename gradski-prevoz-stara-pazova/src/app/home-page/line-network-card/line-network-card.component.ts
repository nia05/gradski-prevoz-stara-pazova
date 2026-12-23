import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TimetableService } from '../../timetable/timetable.service';
import { LineColorPipe } from '../../shared/pipes/line-color.pipe';
import { LINE_NETWORK_PATH } from '../../shared/constants/route-paths';

@Component({
  selector: 'app-line-network-card',
  imports: [RouterLink, LineColorPipe],
  templateUrl: './line-network-card.component.html',
  styleUrl: './line-network-card.component.scss',
})
export class LineNetworkCardComponent {
  readonly lines = inject(TimetableService).lines;
  readonly lineNetworkPath = LINE_NETWORK_PATH;
}
