import { BUS_STOP_LABELS } from '../constants/bus-stop-labels';
import { BusStopOption } from '../models/bus-stop-option.model';
import { BusStop } from '../models/timetable.model';

export function createBusStopOptions(busStops: BusStop[]): BusStopOption[] {
  const busStopOptionsByPlaceAndName = new Map<string, BusStopOption>();
  for (const busStop of busStops) {
    const timetableName = removeRoadSideSuffix(busStop.name);
    const placeAndName = `${busStop.place}/${timetableName}`;
    if (!busStopOptionsByPlaceAndName.has(placeAndName)) {
      const busStopLabel = BUS_STOP_LABELS[busStop.name] ?? BUS_STOP_LABELS[timetableName];
      busStopOptionsByPlaceAndName.set(placeAndName, {
        order: busStop.order,
        place: busStop.place,
        name: busStopLabel?.name ?? timetableName,
        description: busStopLabel?.description,
      });
    }
  }
  return [...busStopOptionsByPlaceAndName.values()];
}

function removeRoadSideSuffix(busStopName: string): string {
  return busStopName.replace(/ - [dl]$/, '');
}
