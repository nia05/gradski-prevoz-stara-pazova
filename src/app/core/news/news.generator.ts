import { News, NewsContentType, NewsResponse } from './news.model';

export function createNews(news: Partial<News> = {}): News {
  return Object.assign(
    {
      id: 1,
      title: 'Javni prevoz u opštini Stara Pazova: Pogledajte koje su linije i gde naći red vožnje',
      summary: 'Od 6. jula 2026. radi novi gradski i prigradski javni prevoz.',
      date: '2026-08-02',
      image: 'images/news/novi-autobusi.jpg',
      imageAlt: 'Novi plavi autobusi parkirani na parkingu',
      imageSource: 'RTV Stara Pazova',
      source: { name: 'RTV Stara Pazova', url: 'https://www.rtvstarapazova.rs/sr/vest.php?id=22342' },
      content: [
        {
          type: NewsContentType.Paragraph,
          text: 'Od ponedeljka, 6. jula 2026. godine, na teritoriji opštine Stara Pazova počeo je sa radom novi sistem gradskog i prigradskog javnog prevoza putnika.',
        },
      ],
    },
    news
  );
}

export function createNewsResponse(response: Partial<NewsResponse> = {}): NewsResponse {
  return Object.assign({ news: [createNews()] }, response);
}
