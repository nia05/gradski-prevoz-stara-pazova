import { Component, input, output } from '@angular/core';

import { IconPath } from '../icon-path.model';

@Component({
  selector: 'app-direction-toggle',
  templateUrl: './direction-toggle.component.html',
  styleUrl: './direction-toggle.component.scss'
})
export class DirectionToggleComponent {
  readonly directionName = input.required<string>();
  readonly directionChange = output();

  protected readonly iconPath = IconPath;

  protected changeDirection(): void {
    this.directionChange.emit();
  }
}
