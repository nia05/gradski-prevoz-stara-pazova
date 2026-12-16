export interface LinePresentation {
  lineNumber: number;
  title: string;
  subtitle?: string;
  directionLabels?: { A: string; B: string };
}

export const LINE_PRESENTATIONS: LinePresentation[] = [
  {
    lineNumber: 1,
    title: 'Stara Pazova – Nova Pazova',
    directionLabels: { A: 'Prema Novoj Pazovi', B: 'Prema Staroj Pazovi' },
  },
  {
    lineNumber: 2,
    title: 'Stara Pazova – Krnješevci',
    subtitle: 'preko Vojke',
    directionLabels: { A: 'Prema Krnješevcima', B: 'Prema Staroj Pazovi' },
  },
  {
    lineNumber: 3,
    title: 'Stara Pazova – Golubinci',
    directionLabels: { A: 'Prema Golubincima', B: 'Prema Staroj Pazovi' },
  },
  {
    lineNumber: 4,
    title: 'Stara Pazova – Surduk',
    subtitle: 'preko Starih Banovaca i Belegiša',
    directionLabels: { A: 'Prema Surduku', B: 'Prema Staroj Pazovi' },
  },
  {
    lineNumber: 5,
    title: 'Stara Pazova – Novi Banovci',
    subtitle: 'preko Nove Pazove i Starih Banovaca',
    directionLabels: { A: 'Prema Novim Banovcima', B: 'Prema Staroj Pazovi' },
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
    directionLabels: { A: 'Prema Novim Banovcima', B: 'Prema Surduku' },
  },
];
