import { Component } from '@angular/core';
import { StepperComponent } from './stepper/stepper.component';
import { LineNetworkCardComponent } from './line-network-card/line-network-card.component';
import { NewsCardComponent } from './news-card/news-card.component';

@Component({
  selector: 'app-home-page',
  imports: [StepperComponent, LineNetworkCardComponent, NewsCardComponent],
  templateUrl: './home-page.component.html',
  styleUrl: './home-page.component.scss',
})
export class HomePageComponent {}
