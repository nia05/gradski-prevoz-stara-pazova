import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';

import { NewsSectionComponent } from './news-section.component';
import { createNews, createNewsResponse } from '../../../core/news/news.generator';
import { NEWS_URL } from '../../../core/news/news.constants';

describe('NewsSectionComponent', () => {
  let fixture: ComponentFixture<NewsSectionComponent>;

  const newestNews = createNews({
    id: 5,
    title: 'Izmenjen red vožnje na liniji 8 kroz Podunavlje',
    summary: 'Linija 8 od 7. decembra ima nove termine polazaka.',
    date: '2026-12-04',
  });
  const middleNews = createNews({ id: 2, title: 'Linija 6 ne može do Železničke stanice', date: '2026-10-06' });
  const olderNews = createNews({ id: 4, title: 'Izmena stajališta na prigradskoj liniji 2', date: '2026-08-22' });
  const oldestNews = createNews({ id: 3, title: 'Počelo obeležavanje autobuskih stajališta za budući javni prevoz', date: '2026-06-07' });

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NewsSectionComponent],
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    })
    .compileComponents();

    fixture = TestBed.createComponent(NewsSectionComponent);
    fixture.detectChanges();
    TestBed.inject(HttpTestingController)
      .expectOne(NEWS_URL)
      .flush(createNewsResponse({ news: [newestNews, middleNews, olderNews, oldestNews] }));
    await fixture.whenStable();
    fixture.detectChanges();
  });

  function getTexts(selector: string): string[] {
    return Array.from<HTMLElement>(fixture.nativeElement.querySelectorAll(selector)).map(element => element.textContent!.trim());
  }

  it('shows the first three news with their summary and date', () => {
    expect(getTexts('.news-card__title')).toEqual([newestNews.title, middleNews.title, olderNews.title]);
    expect(getTexts('.news-card__summary')[0]).toBe(newestNews.summary);
    expect(getTexts('.news-card__date')[0]).toBe('04.12.2026.');
  });
});
