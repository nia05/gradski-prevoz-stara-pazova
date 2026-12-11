import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BusStopCardComponent } from './bus-stop-card.component';
import { createBusStop } from '../../../core/bus-lines/bus-lines.generator';

describe('BusStopCardComponent', () => {
  let component: BusStopCardComponent;
  let fixture: ComponentFixture<BusStopCardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BusStopCardComponent],
    })
    .compileComponents();

    fixture = TestBed.createComponent(BusStopCardComponent);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('busStop', createBusStop({ address: 'Ćirila i Metodija 22', photo: 'images/bus-stops/stara-pazova-as.png', busLineNumbers: [1, 7] }));
    fixture.detectChanges();
  });

  function getTexts(selector: string): string[] {
    return Array.from<HTMLElement>(fixture.nativeElement.querySelectorAll(selector)).map(element => element.textContent!.trim());
  }

  it('shows the bus stop address and the bus lines that stop there', () => {
    expect(getTexts('.bus-stop-card__street')).toEqual(['Ćirila i Metodija 22']);
    expect(getTexts('.bus-stop-card__town')).toEqual(['Stara Pazova']);
    expect(getTexts('.bus-stop-card__badge')).toEqual(['1', '7']);
  });

  it('shows an illustration when the bus stop has no photo', () => {
    fixture.componentRef.setInput('busStop', createBusStop({ id: 'nova-pazova-centar', town: 'Nova Pazova', name: 'Centar' }));
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('.bus-stop-card__photo')).toBeNull();
    expect(fixture.nativeElement.querySelector('.bus-stop-card__no-photo-illustration')).not.toBeNull();
  });

  it('asks to close the card', () => {
    const closeCard = jasmine.createSpy();
    component.closeCard.subscribe(closeCard);
    fixture.nativeElement.querySelector('.bus-stop-card__close').click();
    expect(closeCard).toHaveBeenCalled();
  });
});
