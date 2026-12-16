import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';
import { Line, Timetable } from './timetable.model';

const TIMETABLE_URL = 'data/timetable.json';

@Injectable({ providedIn: 'root' })
export class TimetableService {
  private readonly http = inject(HttpClient);

  readonly lines = toSignal(
    this.http.get<Timetable>(TIMETABLE_URL).pipe(
      map((timetable) => timetable.lines)),
      { initialValue: [] as Line[] },
  );
}
