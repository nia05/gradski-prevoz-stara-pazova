export interface LineOption {
  lineNumber: number;
  title: string;
  subtitle?: string;
  directionLabels?: { forward: string; reverse: string };
}

export function createLineColor(lineNumber: number): string {
  return `var(--color-line-${lineNumber})`;
}

export const LINE_OPTIONS: LineOption[] = [
  {
    lineNumber: 1,
    title: 'Stara Pazova – Nova Pazova',
    directionLabels: { forward: 'Prema Novoj Pazovi', reverse: 'Prema Staroj Pazovi' },
  },
  {
    lineNumber: 2,
    title: 'Stara Pazova – Krnješevci',
    subtitle: 'preko Vojke',
    directionLabels: { forward: 'Prema Krnješevcima', reverse: 'Prema Staroj Pazovi' },
  },
  {
    lineNumber: 3,
    title: 'Stara Pazova – Golubinci',
    directionLabels: { forward: 'Prema Golubincima', reverse: 'Prema Staroj Pazovi' },
  },
  {
    lineNumber: 4,
    title: 'Stara Pazova – Surduk',
    subtitle: 'preko Starih Banovaca i Belegiša',
    directionLabels: { forward: 'Prema Surduku', reverse: 'Prema Staroj Pazovi' },
  },
  {
    lineNumber: 5,
    title: 'Stara Pazova – Novi Banovci',
    subtitle: 'preko Nove Pazove i Starih Banovaca',
    directionLabels: { forward: 'Prema Novim Banovcima', reverse: 'Prema Staroj Pazovi' },
  },
  {
    lineNumber: 6,
    title: 'Stara Pazova (kružna)',
    subtitle: 'Kružna linija',
  },
  {
    lineNumber: 7,
    title: 'Nova Pazova (kružna)',
    subtitle: 'Kružna linija',
  },
  {
    lineNumber: 8,
    title: 'Surduk – Novi Banovci',
    subtitle: 'preko Belegiša i Starih Banovaca',
    directionLabels: { forward: 'Prema Novim Banovcima', reverse: 'Prema Surduku' },
  },
];
