import { BusLine, BusLineType, BusLinesResponse, BusStop, Direction, DirectionCode } from './bus-lines.model';

export function createBusStop(busStop: Partial<BusStop> = {}): BusStop {
  return Object.assign(
    {
      id: 'stara-pazova-stara-pazova-as',
      town: 'Stara Pazova',
      name: 'Stara Pazova AS',
      busLineNumbers: [1, 6],
      km: 0,
    },
    busStop
  );
}

export function createDirection(direction: Partial<Direction> = {}): Direction {
  return Object.assign(
    {
      code: DirectionCode.A,
      from: 'Stara Pazova – Stara Pazova AS',
      to: 'Nova Pazova – Aerodrom glavni ulaz - okretnica',
      towards: 'Prema Novoj Pazovi',
      skippedBusStopIds: [],
      routeChangeNewsId: null,
      mapId: null,
      busStops: [createBusStop()],
      timetable: { weekday: [], saturday: [], sunday: [] },
    },
    direction
  );
}

export function createBusLine(busLine: Partial<BusLine> = {}): BusLine {
  return Object.assign(
    {
      number: 1,
      name: 'Stara Pazova – Nova Pazova',
      description: null,
      type: BusLineType.Suburban,
      validFrom: '2026-10-05',
      registerNumber: 1,
      directions: [
        createDirection(),
        createDirection({ code: DirectionCode.B, towards: 'Prema Staroj Pazovi' }),
      ],
    },
    busLine
  );
}

export function createCircularBusLine(busLine: Partial<BusLine> = {}): BusLine {
  return createBusLine(Object.assign(
    {
      number: 6,
      name: 'Gradska linija Stara Pazova',
      description: 'Kružna linija',
      type: BusLineType.Urban,
      directions: [createDirection({ code: DirectionCode.A, towards: 'Kružna linija' })],
    },
    busLine
  ));
}

export function createBusLinesResponse(response: Partial<BusLinesResponse> = {}): BusLinesResponse {
  return Object.assign({ lines: [createBusLine()] }, response);
}
