import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';

import { NewsItemPageComponent } from './news-item-page.component';
import { createNews, createNewsResponse } from '../core/news/news.generator';
import { NEWS_URL } from '../core/news/news.constants';
import { NewsContentType } from '../core/news/news.model';

describe('NewsItemPageComponent', () => {
  let fixture: ComponentFixture<NewsItemPageComponent>;

  const busLine8News = createNews({
    id: 5,
    title: 'Izmenjen red vožnje na liniji 8 kroz Podunavlje',
    date: '2026-12-04',
    content: [
      { type: NewsContentType.Paragraph, text: 'Linija 8 od 7. decembra ima nove termine polazaka.' },
      {
        type: NewsContentType.Links,
        links: [{ text: 'Red vožnje', url: 'https://starapazova.rs/rs/privreda/saobracaj-2.html' }],
      },
    ],
  });

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NewsItemPageComponent],
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    })
    .compileComponents();

    fixture = TestBed.createComponent(NewsItemPageComponent);
    fixture.componentRef.setInput('newsId', '5');
    fixture.detectChanges();
    TestBed.inject(HttpTestingController)
      .expectOne(NEWS_URL)
      .flush(createNewsResponse({ news: [createNews(), busLine8News] }));
    await fixture.whenStable();
    fixture.detectChanges();
  });

  function getText(selector: string): string {
    return fixture.nativeElement.querySelector(selector).textContent.trim();
  }

  it('shows the chosen news with its date, photo source, text, links and source', () => {
    expect(getText('.news-item-page__title')).toBe(busLine8News.title);
    expect(getText('.news-item-page__date')).toBe('04.12.2026.');
    expect(getText('.news-item-page__image-source')).toBe('Foto: RTV Stara Pazova');
    expect(getText('.news-item-page__content p')).toBe('Linija 8 od 7. decembra ima nove termine polazaka.');
    expect(getText('.news-item-page__links a')).toBe('Red vožnje');
    expect(getText('.news-item-page__source a')).toBe('RTV Stara Pazova');
  });
});
