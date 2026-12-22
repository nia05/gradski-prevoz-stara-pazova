import { Component, computed, input } from '@angular/core';
import { STEPS, Step } from '../../../shared/constants/steps';

@Component({
  selector: 'app-step-header',
  templateUrl: './step-header.component.html',
  styleUrl: './step-header.component.scss',
})
export class StepHeaderComponent {
  readonly currentStep = input.required<Step>();

  readonly totalSteps = STEPS.directionAndBusStop.number;
  readonly isFirstStep = computed(() => this.currentStep() === STEPS.lineSelection);
}
