export interface LineOption {
  lineNumber: number;
  title: string;
  subtitle?: string;
  directionLabels?: { forward: string; reverse: string };
}
