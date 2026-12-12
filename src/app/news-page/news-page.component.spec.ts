import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';

import { NewsPageComponent } from './news-page.component';
import { createNews, createNewsResponse } from '../core/news/news.generator';
import { NEWS_URL } from '../core/news/news.constants';

describe('NewsPageComponent', () => {
  let fixture: ComponentFixture<NewsPageComponent>;

  const lastNews = createNews({ id: 3, title: 'Počelo obeležavanje autobuskih stajališta za budući javni prevoz' });
  const firstPageNews = Array.from({ length: 10 }, (_, index) => createNews({ id: index + 10 }));

  async function showPage(pageNumber: string): Promise<void> {
    fixture.componentRef.setInput('strana', pageNumber);
    await fixture.whenStable();
    fixture.detectChanges();
  }

  function getTexts(selector: string): string[] {
    return Array.from<HTMLElement>(fixture.nativeElement.querySelectorAll(selector)).map(element => element.textContent!.trim());
  }

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NewsPageComponent],
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    })
    .compileComponents();

    fixture = TestBed.createComponent(NewsPageComponent);
    fixture.detectChanges();
    TestBed.inject(HttpTestingController)
      .expectOne(NEWS_URL)
      .flush(createNewsResponse({ news: [...firstPageNews, lastNews] }));
    await fixture.whenStable();
    fixture.detectChanges();
  });

  it('shows ten news on the first page with a link to the next page', () => {
    expect(getTexts('.news-card__title').length).toBe(10);
    expect(getTexts('.pagination__page')).toEqual(['1', '2', '']);
    expect(fixture.nativeElement.querySelector('[aria-label="Prethodna strana"]')).toBeNull();
    expect(getTexts('.pagination__page--current')).toEqual(['1']);
  });

  it('shows the remaining news on the second page with a previous page link and without a next page link', async () => {
    await showPage('2');

    expect(getTexts('.news-card__title')).toEqual([lastNews.title]);
    expect(getTexts('.pagination__page')).toEqual(['', '1', '2']);
  });
});
