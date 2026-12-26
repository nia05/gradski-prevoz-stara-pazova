import { HttpClient } from '@angular/common/http';
import { Injectable, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { Timetable } from '../shared/models/timetable.model';
import { TIMETABLE_URL } from '../shared/constants/data-urls';

@Injectable({ providedIn: 'root' })
export class TimetableService {
  private readonly http = inject(HttpClient);

  private readonly timetable = toSignal(this.http.get<Timetable>(TIMETABLE_URL));

  readonly lines = computed(() => this.timetable()?.lines ?? []);
  readonly networkMap = computed(() => this.timetable()?.networkMap);
  readonly busStopDetails = computed(() => this.timetable()?.busStopDetails ?? []);
}
