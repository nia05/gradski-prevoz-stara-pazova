import { Component } from '@angular/core';
import { StepperComponent } from './stepper/stepper.component';
import { LineNetworkCardComponent } from './line-network-card/line-network-card.component';
import { NoticesCardComponent } from './notices-card/notices-card.component';

@Component({
  selector: 'app-home-page',
  imports: [StepperComponent, LineNetworkCardComponent, NoticesCardComponent],
  templateUrl: './home-page.component.html',
  styleUrl: './home-page.component.scss',
})
export class HomePageComponent {}
