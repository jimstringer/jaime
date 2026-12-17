import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { useLocalBackupStorage } from "../hooks/uselocalbackupstorage";
import { isAfter, addWeeks, formatDistanceToNow, addDays } from 'date-fns'
import { toast } from "sonner";


const AppBackupModal = () => {
  const [needBackup, setNeedBackup] = useState(false);
  const navigate = useNavigate();
  const dialog = document.querySelector<HTMLDialogElement>("#dlgbackup");
  //const today = startOfDay(new Date()); //today at midnight local time
  const today = new Date(); //today now so isAfter will trigger

  // The initial object passed in is only used to seed on app first run
  const [backupSchedule, setBackupSchedule] = useLocalBackupStorage( {
    frequency: "weekly",
    lastBackupDate: '', // don't set until a backup happens
    nextBackupDate: addWeeks(today,1).toISOString(), // default to one week later
    lastBackupVersion: '', // default version
    reminderWasShown: '', // set to next day so if they don't export we nag again.
  });

  let daysSinceLastExport = '';
  if (backupSchedule.lastBackupDate) {
     daysSinceLastExport = formatDistanceToNow(backupSchedule.lastBackupDate);
  }


  useEffect(() => {
    const remind = isAfter(today, new Date(backupSchedule.nextBackupDate));
    // wasReminded is set to tomorrow when either button is clicked.
    // it is set to "" when export is done.
    console.log("AppBackupModule useEffect");
    let needRemind = true;
    if (backupSchedule.reminderWasShown) {
      // Do we need to remind again
      needRemind = isAfter(today, new Date(backupSchedule.reminderWasShown));
    }


    //need to check if now isAfter reminderWasShown 

    // see if we need to notify user
    if (remind && needRemind) {
      setNeedBackup(true);
    }
  }, [backupSchedule, today]);

  function handleBackupNow() {
    setNeedBackup(false);
    setBackupSchedule(prev => ({ ...prev, reminderWasShown: addDays(today, 1).toISOString() }));
    // Navigate to the export page
    navigate("/settings/export");
  }
  
  function handleSetLater() {
    setBackupSchedule(prev => ({ ...prev, reminderWasShown: addDays(today, 1).toISOString() }));
    setNeedBackup(false);
    toast("You will be reminded again tomorrow!");
  }

  if (needBackup && dialog) dialog.showModal();

  return (
    <div className="flex">
      <dialog id="dlgbackup" className="modal">
        <div className="modal-box">
          <h3 className="font-bold text-lg">Backup Your Data</h3>
          <p className="py-4 bg-info/10 text-info">{ daysSinceLastExport ? 
            "It's been " + daysSinceLastExport + " since your last backup." :
            "You have never exported your data!"} We recommend exporting a backup of your data weekly. 
            You can export your data by going to the Export page
            in the Settings menu. This will allow you to save a copy of your
            data on your device or email it to yourself. 
          </p>
          <div className="modal-action">
            <form className="flex gap-2" method="dialog">
              {/* if there is a button in form, it will close the modal */}
              <button className="btn btn-secondary w-32" onClick={handleSetLater}>
                Remind Tomorrow
              </button>
              <button className="btn btn-accent text-accent-content w-32" onClick={handleBackupNow}>
                Goto Export
              </button>
            </form>
          </div>
        </div>
      </dialog>
    </div>
  );
};

export default AppBackupModal;
