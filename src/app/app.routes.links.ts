import { Params } from '@angular/router';

import { RouteLink } from './app.routes.model';
import { BUS_LINE_PATH, NEWS_PAGE_QUERY_PARAM, NEWS_PATH, ROOT_PATH } from './app.routes.constants';
import { DirectionCode } from './core/bus-lines/bus-lines.model';

export function getBusLineLink(busLineNumber: number): RouteLink {
  return [ROOT_PATH, BUS_LINE_PATH, busLineNumber];
}

export function getBusStopLink(busLineNumber: number, directionCode: DirectionCode, busStopId: string): RouteLink {
  return [...getBusLineLink(busLineNumber), directionCode, busStopId];
}

export function getNewsLink(newsId: number): RouteLink {
  return [ROOT_PATH, NEWS_PATH, newsId];
}

export function getNewsPageQueryParams(pageNumber: number): Params {
  return { [NEWS_PAGE_QUERY_PARAM]: pageNumber };
}
