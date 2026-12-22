import { Component, input, output } from '@angular/core';
import { ICONS } from '../../shared/constants/icons';

@Component({
  selector: 'app-direction-switch',
  templateUrl: './direction-switch.component.html',
  styleUrl: './direction-switch.component.scss',
})
export class DirectionSwitchComponent {
  readonly directionLabel = input.required<string>();
  readonly switchDirection = output();

  readonly icons = ICONS;
}
