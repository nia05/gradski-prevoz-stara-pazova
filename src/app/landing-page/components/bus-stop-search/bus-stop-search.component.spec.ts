import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BusStopSearchComponent } from './bus-stop-search.component';
import { createBusStop } from '../../../core/bus-lines/bus-lines.generator';

describe('BusStopSearchComponent', () => {
  let component: BusStopSearchComponent;
  let fixture: ComponentFixture<BusStopSearchComponent>;

  const busStationBusStop = createBusStop();
  const dunavExitBusStop = createBusStop({ id: 'stara-pazova-izlaz-ka-n-pazovi-dunav', name: 'Izlaz ka N. Pazovi - Dunav' });
  const elektrometalExitBusStop = createBusStop({ id: 'nova-pazova-izlaz-elektrometal', town: 'Nova Pazova', name: 'Izlaz - Elektrometal' });

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BusStopSearchComponent],
    })
    .compileComponents();

    fixture = TestBed.createComponent(BusStopSearchComponent);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('busLineNumber', 1);
    fixture.componentRef.setInput('busStops', [busStationBusStop, dunavExitBusStop, elektrometalExitBusStop]);
    fixture.detectChanges();
  });

  function typeSearchTerm(searchTerm: string): void {
    const input: HTMLInputElement = fixture.nativeElement.querySelector('.bus-stop-search__input');
    input.value = searchTerm;
    input.dispatchEvent(new Event('input'));
    fixture.detectChanges();
  }

  function getTexts(selector: string): string[] {
    return Array.from<HTMLElement>(fixture.nativeElement.querySelectorAll(selector)).map(element => element.textContent!.trim());
  }

  it('suggests the bus stops whose name contains the search term and bolds the match', () => {
    typeSearchTerm('iz');
    expect(getTexts('.bus-stop-search__suggestion-name')).toEqual([dunavExitBusStop.name, elektrometalExitBusStop.name]);
    expect(getTexts('.bus-stop-search__suggestion-name strong')).toEqual(['Iz', 'Iz']);
  });

  it('explains that the bus line does not stop at a bus stop that matches nothing', () => {
    typeSearchTerm('Batajnica');
    expect(getTexts('.bus-stop-search__error')).toEqual(['Linija 1 ne staje na „Batajnica“. Proveri naziv.']);
    expect(getTexts('.bus-stop-search__suggestion-name')).toEqual([]);
  });

  it('explains that a bus stop name has only letters and numbers', () => {
    typeSearchTerm('<');
    expect(getTexts('.bus-stop-search__error')).toEqual(['Naziv stajališta može da sadrži samo slova i brojeve.']);
  });

  it('emits the chosen bus stop', () => {
    spyOn(component.busStopChange, 'emit');
    typeSearchTerm('AS');
    fixture.nativeElement.querySelector('.bus-stop-search__suggestion').click();
    expect(component.busStopChange.emit).toHaveBeenCalledWith(busStationBusStop);
  });

  it('shows the selected bus stop and clears it', () => {
    spyOn(component.busStopChange, 'emit');
    typeSearchTerm('AS');
    fixture.nativeElement.querySelector('.bus-stop-search__suggestion').click();
    fixture.detectChanges();
    expect(getTexts('.bus-stop-search__selected-name')).toEqual([busStationBusStop.name]);
    fixture.nativeElement.querySelector('.bus-stop-search__clear').click();
    expect(component.busStopChange.emit).toHaveBeenCalledWith(null);
  });
});
