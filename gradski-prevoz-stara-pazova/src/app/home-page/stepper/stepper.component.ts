import { Component, computed, inject, linkedSignal, signal } from '@angular/core';
import { Router } from '@angular/router';
import { TimetableService } from '../../timetable/timetable.service';
import { StepHeaderComponent } from './step-header/step-header.component';
import { LineSelectComponent } from './line-select/line-select.component';
import { BusStopSearchComponent } from './bus-stop-search/bus-stop-search.component';
import { DEPARTURES_PATH } from '../../shared/constants/route-paths';
import { ICONS } from '../../shared/constants/icons';
import { LineOption } from '../../shared/models/line-option.model';
import { createLineColor } from '../../shared/utils/line-color';
import { DIRECTION_CODE, CIRCULAR_DIRECTION_LABEL } from '../../shared/constants/direction';
import { DirectionOption } from '../../shared/models/direction-option.model';
import { createDirectionOption } from '../../shared/utils/direction-option';
import { STEPS } from '../../shared/constants/steps';
import { BusStopOption } from '../../shared/models/bus-stop-option.model';

@Component({
  selector: 'app-stepper',
  imports: [StepHeaderComponent, LineSelectComponent, BusStopSearchComponent],
  templateUrl: './stepper.component.html',
  styleUrl: './stepper.component.scss',
})
export class StepperComponent {
  private readonly timetableService = inject(TimetableService);
  private readonly router = inject(Router);

  readonly icons = ICONS;
  readonly createLineColor = createLineColor;

  readonly selectedLine = signal<LineOption | null>(null);
  readonly isSecondStepShown = signal(false);

  readonly isCircularLine = computed(() => !this.selectedLine()?.directionLabels);

  readonly currentStep = computed(() => {
    if (!this.isSecondStepShown()) {
      return STEPS.lineSelection;
    }
    return this.isCircularLine() ? STEPS.busStop : STEPS.directionAndBusStop;
  });

  private readonly directionOptions = computed(() => {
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

  showFirstStep(): void {
    this.isSecondStepShown.set(false);
    this.selectedBusStop.set(null);
  }

  switchDirection(): void {
    const otherDirection = this.directionOptions().find((directionOption) => directionOption !== this.selectedDirection());
    if (otherDirection) {
      this.selectedDirection.set(otherDirection);
    }
  }

  showDepartures(): void {
    this.router.navigate([
      DEPARTURES_PATH,
      this.selectedLine()?.lineNumber,
      this.selectedDirection().slug,
      this.selectedBusStop()?.order,
    ]);
  }
}
