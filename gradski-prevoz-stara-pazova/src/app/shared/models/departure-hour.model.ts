export interface DepartureHour {
  hour: string;
  departureTimes: DepartureTime[];
}

export interface DepartureTime {
  time: string;
  minutes: string;
  isPast: boolean;
}
