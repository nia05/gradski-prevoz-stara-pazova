import { Component } from '@angular/core';
import { ICONS } from '../../icons';

@Component({
  selector: 'app-notices-card',
  templateUrl: './notices-card.component.html',
  styleUrl: './notices-card.component.scss',
})
export class NoticesCardComponent {
  readonly icons = ICONS;
}
