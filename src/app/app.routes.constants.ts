import { RouteLink } from './app.routes.model';

export const APP_TITLE = 'Gradski prevoz Stara Pazova';

export const ROOT_PATH = '/';
export const HOME_PATH = '';
export const BUS_LINE_PATH = 'linija';
export const BUS_STOP_PATH = `${BUS_LINE_PATH}/:busLineNumber/:directionCode/:busStopId`;
export const NEWS_PATH = 'vesti';
export const NEWS_ITEM_PATH = `${NEWS_PATH}/:newsId`;
export const NEWS_PAGE_QUERY_PARAM = 'strana';
export const UNKNOWN_PATH = '**';

export const HOME_LINK: RouteLink = [ROOT_PATH, HOME_PATH];
export const NEWS_LIST_LINK: RouteLink = [ROOT_PATH, NEWS_PATH];
