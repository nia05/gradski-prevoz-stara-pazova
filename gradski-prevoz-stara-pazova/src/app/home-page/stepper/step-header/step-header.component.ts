import { Component, computed, input, output } from '@angular/core';

export const STEP_NUMBER = {
  lineSelection: 1,
  directionAndStop: 2,
} as const;

type StepNumber = (typeof STEP_NUMBER)[keyof typeof STEP_NUMBER];

@Component({
  selector: 'app-step-header',
  templateUrl: './step-header.component.html',
  styleUrl: './step-header.component.scss',
})
export class StepHeaderComponent {
  readonly currentStepNumber = input.required<StepNumber>();
  readonly title = input.required<string>();
  readonly backRequested = output();

  readonly totalSteps = STEP_NUMBER.directionAndStop;
  readonly isFirstStep = computed(() => this.currentStepNumber() === STEP_NUMBER.lineSelection);
}
