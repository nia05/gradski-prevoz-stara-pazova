import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BusLineSelectComponent } from './bus-line-select.component';
import { createBusLine, createCircularBusLine } from '../../../core/bus-lines/bus-lines.generator';

describe('BusLineSelectComponent', () => {
  let component: BusLineSelectComponent;
  let fixture: ComponentFixture<BusLineSelectComponent>;

  const busLine = createBusLine();
  const circularBusLine = createCircularBusLine();

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BusLineSelectComponent],
    })
    .compileComponents();

    fixture = TestBed.createComponent(BusLineSelectComponent);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('busLines', [busLine, circularBusLine]);
    fixture.componentRef.setInput('selectedBusLine', null);
    fixture.detectChanges();
  });

  function getSelect(): HTMLSelectElement {
    return fixture.nativeElement.querySelector('select');
  }

  function getTexts(selector: string): string[] {
    return Array.from<HTMLElement>(fixture.nativeElement.querySelectorAll(selector)).map(element => element.textContent!.trim());
  }

  it('shows the placeholder while no bus line is selected', () => {
    expect(getTexts('.bus-line-select__placeholder')).toEqual(['Izaberi liniju']);
  });

  it('lists every bus line with its description', () => {
    expect(getTexts('.bus-line-select__option-name')).toEqual([busLine.name, circularBusLine.name]);
    expect(getTexts('.bus-line-select__option-description')).toEqual(['Kružna linija']);
  });

  it('emits the chosen bus line', () => {
    spyOn(component.busLineChange, 'emit');
    getSelect().value = String(circularBusLine.number);
    getSelect().dispatchEvent(new Event('change'));
    expect(component.busLineChange.emit).toHaveBeenCalledWith(circularBusLine);
  });

  it('selects the chosen bus line', () => {
    fixture.componentRef.setInput('selectedBusLine', busLine);
    fixture.detectChanges();
    expect(getSelect().value).toBe(String(busLine.number));
  });
});
