export function pluralizePoints(count: number): string {
  const lastDigit = count % 10;
  const lastTwoDigits = count % 100;

  if (lastTwoDigits >= 11 && lastTwoDigits <= 19) {
    return `${count} баллов`;
  }

  if (lastDigit === 1) {
    return `${count} балл`;
  }

  if (lastDigit >= 2 && lastDigit <= 4) {
    return `${count} балла`;
  }

  return `${count} баллов`;
}
