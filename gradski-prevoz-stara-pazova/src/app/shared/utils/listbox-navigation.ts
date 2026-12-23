export function getNextOptionIndex(
  currentIndex: number,
  optionCount: number
): number {
  return currentIndex < optionCount - 1 ? currentIndex + 1 : 0;
}

export function getPreviousOptionIndex(
  currentIndex: number,
  optionCount: number
): number {
  return currentIndex > 0 ? currentIndex - 1 : optionCount - 1;
}

export function scrollOptionIntoView(optionId: string): void {
  document.getElementById(optionId)?.scrollIntoView({ block: 'nearest' });
}
