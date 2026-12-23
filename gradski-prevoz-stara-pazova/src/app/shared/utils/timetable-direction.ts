import { DirectionCode } from '../constants/direction';
import { Direction, Line } from '../models/timetable.model';

export function findTimetableDirection(
  lines: Line[],
  lineNumber: number | undefined,
  directionCode: DirectionCode | undefined
): Direction | undefined {
  const line = lines.find(
    (line: Line) => line.number === lineNumber
  );
  return line?.directions.find(
    (direction: Direction) => direction.code === directionCode
  );
}
