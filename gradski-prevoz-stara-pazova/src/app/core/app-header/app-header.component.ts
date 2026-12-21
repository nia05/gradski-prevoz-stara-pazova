import { Component } from '@angular/core';
import { ICONS } from '../../shared/constants/icons';

@Component({
  selector: 'app-header',
  templateUrl: './app-header.component.html',
  styleUrl: './app-header.component.scss',
})
export class AppHeaderComponent {
  readonly icons = ICONS;
}
