import { Injectable, computed } from '@angular/core';
import { httpResource } from '@angular/common/http';

import { BusLinesResponse } from './bus-lines.model';
import { BUS_LINES_URL, EMPTY_BUS_LINES_RESPONSE } from './bus-lines.constants';

@Injectable({ providedIn: 'root' })
export class BusLinesService {
  private readonly busLinesResource = httpResource<BusLinesResponse>(() => BUS_LINES_URL, {
    defaultValue: EMPTY_BUS_LINES_RESPONSE
  });

  readonly busLines = computed(
    () => this.busLinesResource.value().lines
  );
}
