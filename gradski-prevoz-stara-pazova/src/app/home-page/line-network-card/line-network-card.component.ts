import { Component } from '@angular/core';
import { ICONS } from '../../icons';
import { LINE_OPTIONS } from '../../timetable/line-options';

@Component({
  selector: 'app-line-network-card',
  templateUrl: './line-network-card.component.html',
  styleUrl: './line-network-card.component.scss',
})
export class LineNetworkCardComponent {
  readonly icons = ICONS;
  readonly lineCount = LINE_OPTIONS.length;
}
