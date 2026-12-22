export interface NextDeparture {
  time: string;
  timeUntilDeparture: TimeUntilDeparture | null;
}

export interface TimeUntilDeparture {
  hours: number;
  minutes: number;
}
