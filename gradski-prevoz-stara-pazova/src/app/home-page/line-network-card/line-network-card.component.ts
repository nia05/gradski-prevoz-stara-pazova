import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LINE_OPTIONS } from '../../shared/constants/line-options';
import { LineColorPipe } from '../../shared/pipes/line-color.pipe';
import { LINE_NETWORK_PATH } from '../../shared/constants/route-paths';

@Component({
  selector: 'app-line-network-card',
  imports: [RouterLink, LineColorPipe],
  templateUrl: './line-network-card.component.html',
  styleUrl: './line-network-card.component.scss',
})
export class LineNetworkCardComponent {
  readonly lineOptions = LINE_OPTIONS;
  readonly lineNetworkPath = LINE_NETWORK_PATH;
}
