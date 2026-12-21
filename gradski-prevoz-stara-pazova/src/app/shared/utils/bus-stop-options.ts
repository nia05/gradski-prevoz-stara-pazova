import { BUS_STOP_DESCRIPTIONS } from '../constants/bus-stop-descriptions';
import { BusStopOption } from '../models/bus-stop-option.model';
import { BusStop } from '../models/timetable.model';

export function createBusStopOptions(busStops: BusStop[]): BusStopOption[] {
  const busStopOptionsByPlaceAndName = new Map<string, BusStopOption>();
  for (const busStop of busStops) {
    const name = removeRoadSideSuffix(busStop.name);
    const placeAndName = `${busStop.place}/${name}`;
    if (!busStopOptionsByPlaceAndName.has(placeAndName)) {
      const description = BUS_STOP_DESCRIPTIONS[name];
      busStopOptionsByPlaceAndName.set(placeAndName, { order: busStop.order, place: busStop.place, name, description });
    }
  }
  return [...busStopOptionsByPlaceAndName.values()];
}

function removeRoadSideSuffix(busStopName: string): string {
  return busStopName.replace(/ - [dl]$/, '');
}
