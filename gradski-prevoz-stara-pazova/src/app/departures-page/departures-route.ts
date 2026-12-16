export const DEPARTURES_PATH = 'polasci';

export const DEPARTURES_ROUTE_PARAM = {
  lineId: 'lineId',
  direction: 'direction',
  busStopOrder: 'busStopOrder',
} as const;

const { lineId, direction, busStopOrder } = DEPARTURES_ROUTE_PARAM;

export const DEPARTURES_ROUTE_PATH = `${DEPARTURES_PATH}/:${lineId}/:${direction}/:${busStopOrder}`;
