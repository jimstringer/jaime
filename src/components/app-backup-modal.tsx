import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { useLocalBackupStorage } from "../hooks/uselocalbackupstorage";


const AppBackupModal = () => {
  const [needBackup, setNeedBackup] = useState(false);
  const [daysSinceLastExport, setDaysSinceLastExport] = useState(0);
  const navigate = useNavigate();
  const dialog = document.querySelector<HTMLDialogElement>("#dlgbackup");
  const today = new Date();

  // The initial object passed in is only used to seed on app first run
  const [backupSchedule, setBackupSchedule] = useLocalBackupStorage( {
    frequency: "weekly",
    lastBackupDate: '', // don't set until a backup happens
    nextBackupDate: new Date(today.getTime() + 7 * 24 * 60 * 60 * 1000).toISOString(), // default to one week later
    backupLocation: "local",
    lastBackupVersion: '', // default version
  });


  useEffect(() => {
    const todayString = today.toISOString().split("T")[0];
    today.setHours(0, 0, 0, 0);
    console.log(today);
    // see if we need to notify user
    if (todayString >= backupSchedule.nextBackupDate) {
      setNeedBackup(true);
    }
    //const nextExport = new Date(backupSchedule.nextBackupDate);
      //const daysSince = Math.floor((today.getTime() - lastExport.getTime()) / (1000 * 60 * 60 * 24));
  }, [backupSchedule, today]);

  function handleBackupNow() {
    setNeedBackup(false);
    // Navigate to the export page
    navigate("/settings/export");
  }
  
  function handleSetLater() {
    // add 1 day to the last export date so that the backup reminder will be shown again tomorrow
    const newDate = new Date(today);
    newDate.setDate(newDate.getDate() + 1);
    setNeedBackup(false);
  }

  if (needBackup && dialog) dialog.showModal();

  return (
    <div className="flex">
      <dialog id="dlgbackup" className="modal">
        <div className="modal-box">
          <h3 className="font-bold text-lg">Backup Your Data</h3>
          <p className="py-4 bg-info/10 text-info">
            It's been {daysSinceLastExport} days since your last backup. We
            recommend exporting a backup of your data to ensure you don't lose
            any important information.
          </p>
          <p className="py-4">
            You can export your data to a JSON file by going to the Export page
            in the Settings menu. This will allow you to save a copy of your
            data on your device or email it to yourself. 
          </p>
          <div className="modal-action">
            <form method="dialog">
              {/* if there is a button in form, it will close the modal */}
              <button className="btn btn-primary" onClick={handleBackupNow}>
                Goto Export
              </button>
              <button className="btn btn-secondary" onClick={handleSetLater}>
                Later
              </button>
            </form>
          </div>
        </div>
      </dialog>
    </div>
  );
};

export default AppBackupModal;
