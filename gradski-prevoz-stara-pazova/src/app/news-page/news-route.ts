export const NEWS_PATH = 'obavestenja';

export const NEWS_ROUTE_PARAM = {
  newsArticleId: 'newsArticleId',
} as const;

export const NEWS_ARTICLE_ROUTE_PATH = `${NEWS_PATH}/:${NEWS_ROUTE_PARAM.newsArticleId}`;
