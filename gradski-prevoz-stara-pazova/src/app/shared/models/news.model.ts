export interface NewsFeed {
  news: NewsArticle[];
}

export interface NewsArticle {
  id: number;
  title: string;
  summary: string;
  date: string;
  image: string;
  imageAlt: string;
}
