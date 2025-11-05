import Papa from "papaparse";
import type { Row } from "../types";
import { v4 as uuidv4 } from "uuid";

export function parseCsvFile(file: File): Promise<Row[]> {
  return new Promise((resolve, reject) => {
    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete(results: { data: Record<string, string>[]; }) {
        const data = results.data as Record<string, string>[];
        const rows: Row[] = data.map((r) => {
          // sanitize: parse age
          const ageVal = r["age"] ?? r["Age"] ?? r["AGE"];
          const parsedAge = ageVal ? Number(ageVal) : null;
          return {
            id: uuidv4(),
            name: r["name"] || r["Name"] || r["NAME"] || "",
            email: r["email"] || r["Email"] || r["EMAIL"] || "",
            age: Number.isNaN(parsedAge) ? null : parsedAge,
            role: r["role"] || r["Role"] || r["ROLE"] || "",
            ...r, // include extra fields
          };
        });
        resolve(rows);
      },
      error(err: any) {
        reject(err);
      },
    });
  });
}

export function exportToCsv(rows: any[], columns: string[], filename = "export.csv") {
  // Build array of objects only with visible columns
  const data = rows.map((r) =>
    columns.reduce((acc: any, col) => {
      acc[col] = r[col] ?? "";
      return acc;
    }, {})
  );
  const csv = Papa.unparse(data);
  // FileSaver approach
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  return { blob, filename };
}
