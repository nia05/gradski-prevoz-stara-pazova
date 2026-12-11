import { Component, input, output } from '@angular/core';

import { DirectionToggleComponent } from '../../../shared/direction-toggle/direction-toggle.component';
import { IconPath } from '../../../shared/icon-path.model';
import { NextDeparture } from '../../bus-stop-page.model';

@Component({
  selector: 'app-bus-stop-header',
  imports: [DirectionToggleComponent],
  templateUrl: './bus-stop-header.component.html',
  styleUrl: './bus-stop-header.component.scss'
})
export class BusStopHeaderComponent {
  readonly busStopName = input.required<string>();
  readonly busLineNumber = input.required<number>();
  readonly directionName = input.required<string>();
  readonly canChangeDirection = input.required<boolean>();
  readonly nextDeparture = input.required<NextDeparture | undefined>();
  readonly busStopCardOpen = output();
  readonly directionChange = output();

  protected readonly iconPath = IconPath;

  protected openBusStopCard(): void {
    this.busStopCardOpen.emit();
  }

  protected changeDirection(): void {
    this.directionChange.emit();
  }
}
