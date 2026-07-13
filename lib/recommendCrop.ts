export interface CropRow {
  N: number;
  P: number;
  K: number;
  temperature: number;
  humidity: number;
  ph: number;
  rainfall: number;
  label: string;
}

export function recommendCrop(
  dataset: CropRow[],
  N: number,
  P: number,
  K: number,
  temperature: number,
  humidity: number,
  ph: number,
  rainfall: number
): CropRow | null {
  let bestMatch: CropRow | null = null;
  let smallestDistance = Infinity;

  dataset.forEach((row) => {
    const distance =
      Math.abs(row.N - N) +
      Math.abs(row.P - P) +
      Math.abs(row.K - K) +
      Math.abs(row.temperature - temperature) +
      Math.abs(row.humidity - humidity) +
      Math.abs(row.ph - ph) +
      Math.abs(row.rainfall - rainfall);

    if (distance < smallestDistance) {
      smallestDistance = distance;
      bestMatch = row;
    }
  });

  return bestMatch;
}