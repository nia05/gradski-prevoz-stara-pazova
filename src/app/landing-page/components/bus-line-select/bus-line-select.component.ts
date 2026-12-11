import { Component, input, output } from '@angular/core';

import { BusLine } from '../../../core/bus-lines/bus-lines.model';
import { BUS_LINE_COLORS } from '../../../core/bus-lines/bus-lines.constants';
import { IconPath } from '../../../shared/icon-path.model';

@Component({
  selector: 'app-bus-line-select',
  templateUrl: './bus-line-select.component.html',
  styleUrl: './bus-line-select.component.scss'
})
export class BusLineSelectComponent {
  readonly busLines = input.required<BusLine[]>();
  readonly selectedBusLine = input.required<BusLine | null>();
  readonly busLineChange = output<BusLine>();

  protected readonly iconPath = IconPath;
  protected readonly busLineColors = BUS_LINE_COLORS;

  protected selectBusLine(busLineNumber: number): void {
    const chosenBusLine = this.busLines().find(
      busLine => busLine.number === busLineNumber
    );
    this.busLineChange.emit(chosenBusLine!);
  }
}
