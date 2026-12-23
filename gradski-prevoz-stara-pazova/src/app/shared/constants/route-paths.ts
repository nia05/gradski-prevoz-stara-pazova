export const HOME_PATH = '/';
export const DEPARTURES_PATH = 'polasci';
export const LINE_NETWORK_PATH = 'mreza-linija';
export const NEWS_PATH = 'obavestenja';

export const ROUTE_PARAM = {
  lineId: 'lineId',
  direction: 'direction',
  busStopOrder: 'busStopOrder',
  newsArticleId: 'newsArticleId',
} as const;

const { lineId, direction, busStopOrder, newsArticleId } = ROUTE_PARAM;

export const DEPARTURES_ROUTE_PATH = `${DEPARTURES_PATH}/:${lineId}/:${direction}/:${busStopOrder}`;
export const LINE_NETWORK_LINE_ROUTE_PATH = `${LINE_NETWORK_PATH}/:${lineId}`;
export const NEWS_ARTICLE_ROUTE_PATH = `${NEWS_PATH}/:${newsArticleId}`;
