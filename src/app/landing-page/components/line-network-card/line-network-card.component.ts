import { Component } from '@angular/core';

import { IconPath } from '../../../shared/icon-path.model';

@Component({
  selector: 'app-line-network-card',
  templateUrl: './line-network-card.component.html',
  styleUrl: './line-network-card.component.scss'
})
export class LineNetworkCardComponent {
  protected readonly iconPath = IconPath;
}
