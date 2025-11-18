import { parse } from "@fast-csv/parse";
import fs from "fs";

/**
 * Parses a CSV file and returns an array of rows as objects.
 * @param csvPath Absolute path to the CSV file
 * @param options fast-csv parse options
 * @returns Promise resolving to array of parsed rows
 */
export async function parseCsv<T = any>(
  csvPath: string,
  options: Parameters<typeof parse>[0] = { headers: true, ignoreEmpty: true }
): Promise<T[]> {
  const results: T[] = [];
  await new Promise<void>((resolve, reject) => {
    fs.createReadStream(csvPath)
      .pipe(parse<any, any>(options))
      .on("error", (error: Error) => {
        reject(error);
      })
      .on("data", (row: any) => {
        results.push(row as T);
      })
      .on("end", () => {
        resolve();
      });
  });
  return results;
}
