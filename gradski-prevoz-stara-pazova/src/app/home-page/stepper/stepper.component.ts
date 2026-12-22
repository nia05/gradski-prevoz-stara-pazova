import { Component, computed, inject, linkedSignal, signal } from '@angular/core';
import { Router } from '@angular/router';
import { TimetableService } from '../../timetable/timetable.service';
import { StepHeaderComponent } from './step-header/step-header.component';
import { LineSelectComponent } from './line-select/line-select.component';
import { BusStopSearchComponent } from './bus-stop-search/bus-stop-search.component';
import { DirectionSwitchComponent } from '../../core/direction-switch/direction-switch.component';
import { DEPARTURES_PATH } from '../../shared/constants/route-paths';
import { ICONS } from '../../shared/constants/icons';
import { LineOption } from '../../shared/models/line-option.model';
import { LineColorPipe } from '../../shared/pipes/line-color.pipe';
import { DirectionOption } from '../../shared/models/direction-option.model';
import { createDirectionOptions, findOtherDirectionOption } from '../../shared/utils/direction-option';
import { STEPS } from '../../shared/constants/steps';
import { BusStopOption } from '../../shared/models/bus-stop-option.model';
import { findTimetableDirection } from '../../shared/utils/timetable-direction';

@Component({
  selector: 'app-stepper',
  imports: [StepHeaderComponent, LineSelectComponent, BusStopSearchComponent, DirectionSwitchComponent, LineColorPipe],
  templateUrl: './stepper.component.html',
  styleUrl: './stepper.component.scss',
})
export class StepperComponent {
  private readonly timetableService = inject(TimetableService);
  private readonly router = inject(Router);

  readonly icons = ICONS;

  readonly selectedLine = signal<LineOption | null>(null);
  readonly isSecondStepShown = signal(false);

  readonly isCircularLine = computed(() => !this.selectedLine()?.directionLabels);

  readonly currentStep = computed(() =>
    this.isSecondStepShown() ? STEPS.directionAndBusStop : STEPS.lineSelection,
  );

  private readonly directionOptions = computed(() => createDirectionOptions(this.selectedLine()));

  readonly selectedDirection = linkedSignal(() => this.directionOptions()[0]);
  readonly selectedBusStop = linkedSignal<DirectionOption, BusStopOption | null>({
    source: this.selectedDirection,
    computation: () => null,
  });

  readonly selectedDirectionBusStops = computed(() => {
    const selectedTimetableDirection = findTimetableDirection(
      this.timetableService.lines(),
      this.selectedLine()?.lineNumber,
      this.selectedDirection().code,
    );
    return selectedTimetableDirection?.stops ?? [];
  });

  showSecondStep(): void {
    this.isSecondStepShown.set(true);
  }

  showFirstStep(): void {
    this.isSecondStepShown.set(false);
    this.selectedBusStop.set(null);
  }

  switchDirection(): void {
    const otherDirection = findOtherDirectionOption(this.directionOptions(), this.selectedDirection());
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
