import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';
import { Line, Timetable } from '../shared/models/timetable.model';
import { TIMETABLE_URL } from '../shared/constants/data-urls';

@Injectable({ providedIn: 'root' })
export class TimetableService {
  private readonly http = inject(HttpClient);

  private readonly linesFromServer = this.http.get<Timetable>(TIMETABLE_URL).pipe(
    map(
      (timetable: Timetable) => timetable.lines
    )
  );

  readonly lines = toSignal(this.linesFromServer, { initialValue: [] as Line[] });
}
