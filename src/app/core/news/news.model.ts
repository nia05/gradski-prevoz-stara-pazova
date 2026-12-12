export enum NewsContentType {
  Paragraph = 'paragraph',
  Links = 'links',
}

export interface NewsLink {
  text: string;
  url: string;
}

export interface NewsParagraph {
  type: NewsContentType.Paragraph;
  text: string;
}

export interface NewsLinks {
  type: NewsContentType.Links;
  links: NewsLink[];
}

export type NewsContent = NewsParagraph | NewsLinks;

export interface NewsSource {
  name: string;
  url: string;
}

export interface News {
  id: number;
  title: string;
  summary: string;
  date: string;
  image: string;
  imageAlt: string;
  imageSource: string;
  source: NewsSource;
  content: NewsContent[];
}

export interface NewsResponse {
  news: News[];
}
