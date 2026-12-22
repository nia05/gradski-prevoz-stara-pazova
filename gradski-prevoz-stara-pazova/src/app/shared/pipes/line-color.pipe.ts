import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'lineColor' })
export class LineColorPipe implements PipeTransform {
  transform(lineNumber: number): string {
    return `var(--color-line-${lineNumber})`;
  }
}
