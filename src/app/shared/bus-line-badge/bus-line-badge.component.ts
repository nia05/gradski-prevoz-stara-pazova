import { Component, computed, input } from '@angular/core';

import { BUS_LINE_COLORS } from '../../core/bus-lines/bus-lines.constants';

@Component({
  selector: 'app-bus-line-badge',
  templateUrl: './bus-line-badge.component.html',
  styleUrl: './bus-line-badge.component.scss'
})
export class BusLineBadgeComponent {
  readonly busLineNumber = input.required<number>();

  protected readonly color = computed(() => BUS_LINE_COLORS[this.busLineNumber()]);
}
