import Papa from "papaparse";
import { CropRow } from "./recommendCrop";

export async function loadDataset(): Promise<CropRow[]> {
  const response = await fetch("/Crop_recommendation.csv");

  const csvText = await response.text();

  const parsed = Papa.parse<CropRow>(csvText, {
    header: true,
    dynamicTyping: true,
    skipEmptyLines: true,
  });

  return parsed.data.filter(
    (row) =>
      row.N !== undefined &&
      row.P !== undefined &&
      row.K !== undefined &&
      row.temperature !== undefined &&
      row.humidity !== undefined &&
      row.label !== undefined
  );
}