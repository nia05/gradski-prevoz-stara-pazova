import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';

import { BusStopPageComponent } from './bus-stop-page.component';
import { createBusLine, createBusLinesResponse, createBusStop, createDirection } from '../core/bus-lines/bus-lines.generator';
import { BUS_LINES_URL } from '../core/bus-lines/bus-lines.constants';
import { DirectionCode } from '../core/bus-lines/bus-lines.model';

describe('BusStopPageComponent', () => {
  let fixture: ComponentFixture<BusStopPageComponent>;

  const busStationBusStop = createBusStop();
  const busLine = createBusLine({
    directions: [
      createDirection({
        busStops: [busStationBusStop],
        timetable: {
          weekday: [
            { number: 1, times: ['05:00'] },
            { number: 2, times: ['10:30'] },
            { number: 3, times: ['10:45'] },
          ],
          saturday: [{ number: 1, times: ['06:40'] }],
          sunday: [],
        },
      }),
      createDirection({ code: DirectionCode.B, towards: 'Prema Staroj Pazovi', busStops: [busStationBusStop] }),
    ],
  });

  beforeEach(async () => {
    jasmine.clock().install();
    jasmine.clock().mockDate(new Date(2026, 11, 11, 10, 18));

    await TestBed.configureTestingModule({
      imports: [BusStopPageComponent],
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    })
    .compileComponents();

    fixture = TestBed.createComponent(BusStopPageComponent);
    fixture.componentRef.setInput('busLineNumber', busLine.number);
    fixture.componentRef.setInput('directionCode', DirectionCode.A);
    fixture.componentRef.setInput('busStopId', busStationBusStop.id);
    fixture.detectChanges();
    TestBed.inject(HttpTestingController)
      .expectOne(BUS_LINES_URL)
      .flush(createBusLinesResponse({ lines: [busLine] }));
    await fixture.whenStable();
    fixture.detectChanges();
  });

  afterEach(() => {
    jasmine.clock().uninstall();
  });

  function getTexts(selector: string): string[] {
    return Array.from<HTMLElement>(fixture.nativeElement.querySelectorAll(selector)).map(element => element.textContent!.trim());
  }

  function clickDayTab(label: string): void {
    Array.from<HTMLButtonElement>(fixture.nativeElement.querySelectorAll('.day-tabs__tab'))
      .find(dayTab => dayTab.textContent!.trim() === label)!
      .click();
    fixture.detectChanges();
  }

  it('shows the next departure and how many minutes are left', () => {
    expect(getTexts('.next-departure__time')).toEqual(['10:30']);
    expect(getTexts('.next-departure__countdown')).toEqual(['za 12 min']);
  });

  it('groups today\'s departures by hour and marks the past and the next one', () => {
    expect(getTexts('.departures-list__hour')).toEqual(['05', '10']);
    expect(getTexts('.departures-list__time--past')).toEqual(['05:00']);
    expect(getTexts('.departures-list__time--next')).toEqual(['10:30']);
  });

  it('shows the departures of the chosen day without marking them', () => {
    clickDayTab('Subota');
    expect(getTexts('.departures-list__time')).toEqual(['06:40']);
    expect(getTexts('.departures-list__time--past')).toEqual([]);
  });
});
