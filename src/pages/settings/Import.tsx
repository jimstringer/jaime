import { importInto } from 'dexie-export-import';
import { db } from '../../lib/dexie/db';
import { useState } from 'react';
//TODO: This needs to be fixed for this project

export const Import = () => {

  const [progress, setProgress] = useState(0);

  return (
    <div className='flex flex-col' >
      <h1 className='text-2xl font-bold'>Import</h1>
      <p className='text-gray-600'>Import from a json file.</p>
      <progress className="progress progress-info w-56" value={progress} max="100"></progress>
      <input
        type='file'
        accept='.json'
        className='mt-4 file-input'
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
                    type: 'application/json'
                  });
                  await db.delete({ disableAutoOpen: false });
                  await importInto(db, blob, {
                    progressCallback: (progress) => {
                      setProgress(progress.completedRows * 100 / (progress.totalRows ? progress.totalRows : 1));
                      console.log('Import progress:', progress);
                      return true;
                    }
                  });
                  console.log('Imported data:');
                } catch (error) {
                  console.error('Error parsing JSON:', error);
                }
              }
            };
            reader.readAsText(file);
          }
        }}
      />
    </div>
  );
};
