import { Component, computed, inject, linkedSignal, signal } from '@angular/core';
import { Router } from '@angular/router';
import { StepHeaderComponent } from './step-header/step-header.component';
import { LineSelectComponent } from './line-select/line-select.component';
import { BusStopSearchComponent } from './bus-stop-search/bus-stop-search.component';
import { DirectionSwitchComponent } from '../../core/direction-switch/direction-switch.component';
import { DEPARTURES_PATH } from '../../shared/constants/route-paths';
import { ICONS } from '../../shared/constants/icons';
import { STEPS } from '../../shared/constants/steps';
import { BusStop, Direction, Line } from '../../shared/models/timetable.model';
import { LineColorPipe } from '../../shared/pipes/line-color.pipe';

@Component({
  selector: 'app-stepper',
  imports: [StepHeaderComponent, LineSelectComponent, BusStopSearchComponent, DirectionSwitchComponent, LineColorPipe],
  templateUrl: './stepper.component.html',
  styleUrl: './stepper.component.scss',
})
export class StepperComponent {
  private readonly router = inject(Router);

  readonly icons = ICONS;

  readonly selectedLine = signal<Line | null>(null);
  readonly isSecondStepShown = signal(false);

  readonly isCircularLine = computed(() => this.selectedLine()?.directions.length === 1);
  readonly currentStep = computed(() => (this.isSecondStepShown() ? STEPS.directionAndBusStop : STEPS.lineSelection));

  readonly selectedDirection = linkedSignal(() => this.selectedLine()?.directions[0]);
  readonly selectedBusStop = signal<BusStop | null>(null);

  showSecondStep(): void {
    this.isSecondStepShown.set(true);
  }

  showFirstStep(): void {
    this.isSecondStepShown.set(false);
    this.selectedBusStop.set(null);
  }

  switchDirection(): void {
    const otherDirection = this.selectedLine()?.directions.find(
      (direction: Direction) => direction !== this.selectedDirection()
    );
    if (otherDirection) {
      this.selectedDirection.set(otherDirection);
      this.selectedBusStop.set(null);
    }
  }

  showDepartures(): void {
    this.router.navigate([
      DEPARTURES_PATH,
      this.selectedLine()?.number,
      this.selectedDirection()?.slug,
      this.selectedBusStop()?.order,
    ]);
  }
}
