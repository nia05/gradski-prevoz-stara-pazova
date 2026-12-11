import { Component, input, output } from '@angular/core';

import { BusStop } from '../../../core/bus-lines/bus-lines.model';
import { BUS_LINE_COLORS } from '../../../core/bus-lines/bus-lines.constants';
import { IconPath } from '../../../shared/icon-path.model';

@Component({
  selector: 'app-bus-stop-card',
  templateUrl: './bus-stop-card.component.html',
  styleUrl: './bus-stop-card.component.scss'
})
export class BusStopCardComponent {
  readonly busStop = input.required<BusStop>();
  readonly closeCard = output();

  protected readonly iconPath = IconPath;
  protected readonly busLineColors = BUS_LINE_COLORS;

  protected closeBusStopCard(): void {
    this.closeCard.emit();
  }
}
