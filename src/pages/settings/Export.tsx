// This file exports the database to a json file
// Should change it to so user can enter the name of the file
// and the file will be saved with that name
import { exportDB } from 'dexie-export-import';
import { db } from '../../lib/dexie/db';
import { useState } from 'react';
import { useLocalBackupStorage } from "../../hooks/uselocalbackupstorage";

const filedate = new Date();

export const Export = () => {
  const [progress, setProgress] = useState(0);

  const datestring = filedate.toISOString();
  // create the file name with database name, version and date
  const fileName = `${db.name}-export-v${db.verno}-${datestring}.json`;


  // The initial backup schedule was set by component AppUpdateModal 
  const [backupSchedule, setBackupSchedule] = useLocalBackupStorage( null);

  return (
    <div className='flex flex-col'>
      <h1 className='text-2xl font-bold'>Export</h1>
      <p className='text-gray-600'>Export to a json file.</p>
      <progress className="progress progress-info w-56" value={progress} max="100"></progress>
      <div className='' >
        
        <p>Last Backup:{backupSchedule.lastBackupDate ? backupSchedule.lastBackupDate : 'Never'}</p>
        <p>Next Backup Reminder: {backupSchedule.nextBackupDate}</p>
        <p>Frequency: { backupSchedule.frequency }</p>
      </div>
      <button
        className='mt-4 bg-blue-500 text-white px-4 py-2 rounded'
        onClick={async () => {
          // Logic to export to json
          // Configure exportLink

          try {
            const blob = await exportDB(db, {
              prettyJson: true,
              progressCallback: (progress) => {
                setProgress(progress.completedRows * 100 / (progress.totalRows ? progress.totalRows : 1));
                console.log('Export progress:', progress);
                return true;
              }
            });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = fileName;
            a.click();
            URL.revokeObjectURL(url);
            localStorage.setItem('lastExportDate', filedate.toISOString());
            setBackupSchedule({
              lastBackupDate: filedate.toISOString(),
              nextBackupDate: new Date(filedate.getTime() + 7 * 24 * 60 * 60 * 1000).toISOString(), // default to one week later
              frequency: backupSchedule.frequency,
              backupLocation: backupSchedule.backupLocation,
              lastBackupVersion: db.version.toString()
            });
            localStorage.setItem('daysSinceLastExport', '0');
            
          } catch (error) {
            console.error('Error exporting database:', error);
          }
        }}
      >
        Export to JSON
      </button>
    </div>
  );
};
