import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ICONS } from '../../shared/constants/icons';
import { HOME_PATH } from '../../shared/constants/route-paths';

@Component({
  selector: 'app-header',
  imports: [RouterLink],
  templateUrl: './app-header.component.html',
  styleUrl: './app-header.component.scss',
})
export class AppHeaderComponent {
  readonly icons = ICONS;
  readonly homePath = HOME_PATH;
}
