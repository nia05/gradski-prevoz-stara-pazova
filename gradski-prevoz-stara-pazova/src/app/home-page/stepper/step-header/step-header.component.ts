import { Component, computed, input, output } from '@angular/core';
import { ICONS } from '../../../icons';

export const STEPS = {
  lineSelection: { number: 1, title: 'Izaberi liniju' },
  directionAndBusStop: { number: 2, title: 'Smer i stajalište' },
  busStop: { number: 2, title: 'Stajalište' },
} as const;

type Step = (typeof STEPS)[keyof typeof STEPS];

@Component({
  selector: 'app-step-header',
  templateUrl: './step-header.component.html',
  styleUrl: './step-header.component.scss',
})
export class StepHeaderComponent {
  readonly icons = ICONS;
  readonly currentStep = input.required<Step>();
  readonly backRequested = output();

  readonly totalSteps = STEPS.directionAndBusStop.number;
  readonly isFirstStep = computed(() => this.currentStep() === STEPS.lineSelection);
}
