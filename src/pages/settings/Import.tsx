import { importInto } from "dexie-export-import";
import { clearDatabase, db } from "../../lib/dexie/db";
import { useState } from "react";
import { DbInfo } from "../../components/dbinfo";

export const Import = () => {
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [dbinfo, setDbInfo] = useState<{
    name: string;
    tables: { name: string; count: number; primKey: string }[];
  } | null>(null);

  async function onSuccess() {
    const tables = await Promise.all(
      db.tables.map(async (table) => ({
        name: table.name,
        count: await table.count(),
        primKey: table.schema.primKey.src,
      })),
    );
    setDbInfo({ name: db.name, tables });
  }

  return (
    <div className="flex flex-col">
      <h1 className="text-2xl font-bold">Import</h1>
      <p className="text-gray-600">Import from a json file.</p>
      {error && <p className="text-red-500">{error}</p>}
      <progress
        className="progress progress-info w-56"
        value={progress}
        max="100"
      ></progress>
      <input
        type="file"
        accept=".json"
        className="mt-4 file-input"
        onChange={(event) => {
          const file = event.target.files?.[0];
          if (file) {
            const reader = new FileReader();
            reader.onload = async (e) => {
              const content = e.target?.result;
              if (content) {
                // Logic to import from json
                try {
                  //const json = JSON.parse(content as string);
                  // Assuming you have a function to handle the import
                  // handleImport(json);
                  const blob = new Blob([content], {
                    type: "application/json",
                  });
                  await clearDatabase();
                  await importInto(db, blob, {
                    progressCallback: (progress) => {
                      setProgress(
                        (progress.completedRows * 100) /
                          (progress.totalRows ? progress.totalRows : 1),
                      );
                      console.log("Import progress:", progress);
                      return true;
                    },
                    acceptVersionDiff: false,
                  });
                  console.log("Imported data:");
                  await onSuccess();
                  setSuccess(true);
                } catch (error) {
                  setError("Error parsing JSON");
                  console.error("Error parsing JSON:", error);
                }
              }
            };
            reader.readAsText(file);
          }
        }}
      />
      {success && <p className="text-green-500">Import successful!</p>}
      <DbInfo dbinfo={dbinfo} />
    </div>
  );
};
