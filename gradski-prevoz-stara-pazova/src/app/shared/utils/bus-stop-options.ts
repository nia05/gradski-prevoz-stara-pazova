import { BUS_STOP_LABELS } from '../constants/bus-stop-labels';
import { BusStopOption } from '../models/bus-stop-option.model';
import { BusStop } from '../models/timetable.model';

const ROAD_SIDE_SUFFIX = / - [dl]$/;

export function createBusStopOptions(busStops: BusStop[]): BusStopOption[] {
  const busStopOptions: BusStopOption[] = [];
  const addedBusStops = new Set<string>();

  for (const busStop of busStops) {
    const placeAndName = createPlaceAndNameKey(busStop);
    if (!addedBusStops.has(placeAndName)) {
      addedBusStops.add(placeAndName);
      busStopOptions.push(createBusStopOption(busStop));
    }
  }

  return busStopOptions;
}

export function findBusStopIndexesOnBothRoadSides(
  busStops: BusStop[],
  busStopOrder: number
): number[] {
  const selectedBusStop = busStops.find(
    (busStop: BusStop) => busStop.order === busStopOrder
  );
  if (!selectedBusStop) {
    return [];
  }

  const selectedPlaceAndName = createPlaceAndNameKey(selectedBusStop);
  const busStopIndexes: number[] = [];

  busStops.forEach((busStop: BusStop, busStopIndex: number) => {
    if (createPlaceAndNameKey(busStop) === selectedPlaceAndName) {
      busStopIndexes.push(busStopIndex);
    }
  });

  return busStopIndexes;
}

function createBusStopOption(busStop: BusStop): BusStopOption {
  const nameWithoutRoadSide = removeRoadSideSuffix(busStop.name);
  const busStopLabel = BUS_STOP_LABELS[busStop.name] ?? BUS_STOP_LABELS[nameWithoutRoadSide];

  return {
    order: busStop.order,
    place: busStop.place,
    name: busStopLabel?.name ?? nameWithoutRoadSide,
    description: busStopLabel?.description,
  };
}

function createPlaceAndNameKey(busStop: BusStop): string {
  return `${busStop.place}/${removeRoadSideSuffix(busStop.name)}`;
}

function removeRoadSideSuffix(busStopName: string): string {
  return busStopName.replace(ROAD_SIDE_SUFFIX, '');
}
