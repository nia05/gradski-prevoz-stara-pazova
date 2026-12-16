import { BUS_STOP_DISPLAY_NAMES } from '../../../timetable/bus-stop-display-names';
import { BusStop } from '../../../timetable/timetable.model';

export interface BusStopOption {
  order: number;
  place: string;
  name: string;
  displayName: string;
}

export function createBusStopOptions(busStops: BusStop[]): BusStopOption[] {
  const busStopOptionsByPlaceAndName = new Map<string, BusStopOption>();
  for (const busStop of busStops) {
    const name = removeRoadSideSuffix(busStop.name);
    const placeAndName = `${busStop.place}/${name}`;
    if (!busStopOptionsByPlaceAndName.has(placeAndName)) {
      const displayName = BUS_STOP_DISPLAY_NAMES[name] ?? name;
      busStopOptionsByPlaceAndName.set(placeAndName, { order: busStop.order, place: busStop.place, name, displayName });
    }
  }
  return [...busStopOptionsByPlaceAndName.values()];
}

function removeRoadSideSuffix(busStopName: string): string {
  return busStopName.replace(/ - [dl]$/, '');
}
