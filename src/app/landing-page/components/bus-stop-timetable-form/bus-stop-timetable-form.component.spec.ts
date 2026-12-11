import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';

import { BusStopTimetableFormComponent } from './bus-stop-timetable-form.component';
import { createBusLine, createBusLinesResponse, createCircularBusLine } from '../../../core/bus-lines/bus-lines.generator';
import { BUS_LINES_URL } from '../../../core/bus-lines/bus-lines.constants';

describe('BusStopTimetableFormComponent', () => {
  let fixture: ComponentFixture<BusStopTimetableFormComponent>;

  const busLine = createBusLine();
  const circularBusLine = createCircularBusLine();

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BusStopTimetableFormComponent],
      providers: [provideHttpClient(), provideHttpClientTesting()],
    })
    .compileComponents();

    fixture = TestBed.createComponent(BusStopTimetableFormComponent);
    fixture.detectChanges();
    TestBed.inject(HttpTestingController)
      .expectOne(BUS_LINES_URL)
      .flush(createBusLinesResponse({ lines: [busLine, circularBusLine] }));
    await fixture.whenStable();
    fixture.detectChanges();
  });

  function getElement(selector: string): HTMLElement | null {
    return fixture.nativeElement.querySelector(selector);
  }

  function selectBusLine(index: number): void {
    const busLineSelect = getElement('.bus-line-select__box') as HTMLSelectElement;
    busLineSelect.value = (fixture.nativeElement.querySelectorAll('.bus-line-select__option')[index] as HTMLOptionElement).value;
    busLineSelect.dispatchEvent(new Event('change'));
    fixture.detectChanges();
  }

  function getSubmitButton(): HTMLButtonElement {
    return getElement('.bus-stop-timetable-form__submit') as HTMLButtonElement;
  }

  it('shows only the bus line field and a disabled button at first', () => {
    expect(getElement('app-bus-stop-search')).toBeNull();
    expect(getElement('.direction-toggle')).toBeNull();
    expect(getSubmitButton().disabled).toBeTrue();
  });

  it('shows the direction and switches it', () => {
    selectBusLine(0);
    expect(getElement('.direction-toggle__name')?.textContent?.trim()).toBe('Prema Novoj Pazovi');
    getElement('.direction-toggle__button')!.click();
    fixture.detectChanges();
    expect(getElement('.direction-toggle__name')?.textContent?.trim()).toBe('Prema Staroj Pazovi');
  });

  it('has no direction to change for a circular bus line', () => {
    selectBusLine(1);
    expect(getElement('.direction-toggle')).toBeNull();
    expect(getElement('app-bus-stop-search')).not.toBeNull();
  });

  it('enables the button once a bus stop is chosen', () => {
    selectBusLine(0);
    const input: HTMLInputElement = getElement('.bus-stop-search__input') as HTMLInputElement;
    input.value = 'AS';
    input.dispatchEvent(new Event('input'));
    fixture.detectChanges();
    getElement('.bus-stop-search__suggestion')!.click();
    fixture.detectChanges();
    expect(getSubmitButton().disabled).toBeFalse();
  });

  it('keeps the bus stop when the direction changes', () => {
    selectBusLine(0);
    const input: HTMLInputElement = getElement('.bus-stop-search__input') as HTMLInputElement;
    input.value = 'AS';
    input.dispatchEvent(new Event('input'));
    fixture.detectChanges();
    getElement('.bus-stop-search__suggestion')!.click();
    fixture.detectChanges();
    getElement('.direction-toggle__button')!.click();
    fixture.detectChanges();
    expect(getElement('.bus-stop-search__selected-name')?.textContent?.trim()).toBe('Stara Pazova AS');
    expect(getSubmitButton().disabled).toBeFalse();
  });
});
