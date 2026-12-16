import { Component, computed, inject, linkedSignal, signal } from '@angular/core';
import { Router } from '@angular/router';
import { DEPARTURES_PATH } from '../../departures-page/departures-route';
import { ICONS } from '../../icons';
import { LINE_OPTIONS, LineOption, createLineColor } from '../../timetable/line-options';
import { DIRECTION_CODE } from '../../timetable/timetable.model';
import { TimetableService } from '../../timetable/timetable.service';
import { CIRCULAR_DIRECTION_LABEL, DirectionOption, createDirectionOption } from './direction-option';
import { STEPS, StepHeaderComponent } from './step-header/step-header.component';
import { STEPPER_ELEMENTS } from './stepper-elements';
import { BusStopOption } from './bus-stop-search/bus-stop-option';
import { BusStopSearchComponent } from './bus-stop-search/bus-stop-search.component';

@Component({
  selector: 'app-stepper',
  imports: [StepHeaderComponent, BusStopSearchComponent],
  templateUrl: './stepper.component.html',
  styleUrl: './stepper.component.scss',
})
export class StepperComponent {
  private readonly timetableService = inject(TimetableService);
  private readonly router = inject(Router);

  readonly icons = ICONS;
  readonly createLineColor = createLineColor;
  readonly steps = STEPS;
  readonly lineOptions = LINE_OPTIONS;
  readonly elements = STEPPER_ELEMENTS;

  readonly selectedLine = signal<LineOption | null>(null);

  readonly isCircularLine = computed(() => !this.selectedLine()?.directionLabels);

  readonly secondStep = computed(() => (this.isCircularLine() ? STEPS.busStop : STEPS.directionAndBusStop));

  readonly directionOptions = computed(() => {
    const directionLabels = this.selectedLine()?.directionLabels;
    if (!directionLabels) {
      return [createDirectionOption(DIRECTION_CODE.circular, CIRCULAR_DIRECTION_LABEL)];
    }
    return [
      createDirectionOption(DIRECTION_CODE.forward, directionLabels.forward),
      createDirectionOption(DIRECTION_CODE.reverse, directionLabels.reverse),
    ];
  });

  readonly selectedDirection = linkedSignal(() => this.directionOptions()[0]);
  readonly selectedBusStop = linkedSignal<DirectionOption, BusStopOption | null>({
    source: this.selectedDirection,
    computation: () => null,
  });

  readonly selectedDirectionBusStops = computed(() => {
    const selectedTimetableLine = this.timetableService
      .lines()
      .find((timetableLine) => timetableLine.number === this.selectedLine()?.lineNumber);
    const selectedTimetableDirection = selectedTimetableLine?.directions.find(
      (direction) => direction.code === this.selectedDirection().code,
    );
    return selectedTimetableDirection?.stops ?? [];
  });

  showDepartures(): void {
    this.router.navigate([
      DEPARTURES_PATH,
      this.selectedLine()?.lineNumber,
      this.selectedDirection().slug,
      this.selectedBusStop()?.order,
    ]);
  }
}
