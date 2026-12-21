export const LINE_NETWORK_PATH = 'mreza-linija';

export const LINE_NETWORK_ROUTE_PARAM = {
  lineId: 'lineId',
} as const;

export const LINE_NETWORK_LINE_ROUTE_PATH = `${LINE_NETWORK_PATH}/:${LINE_NETWORK_ROUTE_PARAM.lineId}`;
