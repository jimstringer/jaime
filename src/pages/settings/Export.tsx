// This file exports the database to a json file
// Should change it to so user can enter the name of the file
// and the file will be saved with that name
import { exportDB } from "dexie-export-import";
import { db } from "../../lib/dexie/db";
import { useState, type ChangeEvent } from "react";
import { useLocalBackupStorage } from "../../hooks/uselocalbackupstorage";
import { toast } from "sonner";
import { addDays, addMonths, format } from "date-fns";

export const Export = () => {
  const filedate = new Date(); //will be current local date and time.
  // The initial backup schedule was set by component AppUpdateModal
  const [backupSchedule, setBackupSchedule] = useLocalBackupStorage(null);

  const [progress, setProgress] = useState(0);
  const [frequency, setFrequency] = useState(backupSchedule.frequency);
  const [nextBackupDue, setNextBackupDue] = useState(
    backupSchedule.nextBackupDate,
  );
  const [nextReminder, setNextReminder] = useState(
    backupSchedule.reminderWasShown,
  );
  const datestring = format(filedate, "yyyy-MM-dd_HH:mm:ss");

  // create the file name with database name, version and date
  const fileName = `${db.name}-export-v${db.verno}-${datestring}.json`;
  console.log(fileName);

  function showConfirmDialog(
    event: ChangeEvent<HTMLInputElement, HTMLInputElement>,
  ): void {
    //show a confirm dialog and update the backupSchedule
    //decided to just do it and show a toast
    const value = event.currentTarget.value;
    if (
      //value === "hourly" ||
      value === "daily" ||
      value === "weekly" ||
      value === "monthly"
    ) {
      // calc the new nextBackupDate and nextReminderDue
      // If you change the frequency we clear the reminderWasShown
      let nextBackupDate = "";
      switch (value) {
        //case "hourly": //set it 1 hour from now
        //  nextBackupDate = addHours(filedate, 1).toISOString();
        //  break;
        case "daily": //set it to tomorrow
          nextBackupDate = addDays(filedate, 1).toISOString();
          break;
        case "weekly": //set to 1 week from now
          nextBackupDate = addDays(filedate, 7).toISOString();
          break;
        case "monthly":
          nextBackupDate = addMonths(filedate, 1).toISOString();
          break;
      }
      setBackupSchedule((prev) => ({
        ...prev,
        frequency: value,
        nextBackupDate: nextBackupDate,
        reminderWasShown: "",
      }));
      setFrequency(value);
      setNextBackupDue(nextBackupDate);
      setNextReminder(nextBackupDate);
      toast(`Remind Me changed to ${value}`);
    }
  }

  async function doExport() {
    // Logic to export to json
    // Configure exportLink

    try {
      const blob = await exportDB(db, {
        prettyJson: true,
        progressCallback: (progress) => {
          setProgress(
            (progress.completedRows * 100) /
              (progress.totalRows ? progress.totalRows : 1),
          );
          console.log("Export progress:", progress);
          return true;
        },
      });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = fileName;
      a.click();
      URL.revokeObjectURL(url);
      let nextBackupDate = "";
      switch (frequency) {
        //case "hourly": //set it 1 hour from now
        //  nextBackupDate = addHours(filedate, 1).toISOString();
        //  break;
        case "daily": //set it to tomorrow
          nextBackupDate = addDays(filedate, 1).toISOString();
          break;
        case "weekly": //set to 1 week from now
          nextBackupDate = addDays(filedate, 7).toISOString();
          break;
        case "monthly":
          nextBackupDate = addMonths(filedate, 1).toISOString();
          break;
      }
      setBackupSchedule({
        lastBackupDate: filedate.toISOString(),
        nextBackupDate: nextBackupDate,
        frequency: backupSchedule.frequency,
        reminderWasShown: "",
        lastBackupVersion: '' + db.verno,
      });
    } catch (error) {
      console.error("Error exporting database:", error);
    }
  }

  return (
    <div className="flex flex-col items-center">
      <h1 className="text-2xl font-bold">Export</h1>
      <p className="text-gray-600">Export to a json file.</p>
      <div className="grid grid-cols-[40%_60%] bg-base-200 w-full p-4 gap-2">
        <div>
          Last Backup:{" "}
        </div>
          <div className="text-shadow-2xs">
            {backupSchedule.lastBackupDate
              ? format(new Date(backupSchedule.lastBackupDate), "PPpp")
              : "Never"}
          </div>
        <div>
          Next backup Due:{" "}
        </div>
          <div className="">{format(new Date(nextBackupDue), "PPpp")}</div>
        <div>
          Next Reminder:{" "}
        </div>
          <div className="">
            {nextReminder
              ? format(new Date(nextReminder), "PPpp")
              : format(new Date(nextBackupDue), "PPpp")}
          </div>
      </div>
      <div className="bg-base-300 flex flex-col w-full items-center justify-center gap-2 overflow-x-hidden  p-4">
        <label htmlFor="backupfreq" className="p-2">
          Remind me
        </label>
        <div className="join bg-base-200">
          <input
            className="join-item btn checked:bg-secondary checked:text-secondary-content"
            type="radio"
            name="backupfreq"
            aria-label="daily"
            value="daily"
            checked={frequency === "daily"}
            onChange={showConfirmDialog}
          />
          <input
            className="join-item btn checked:bg-secondary checked:text-secondary-content"
            type="radio"
            name="backupfreq"
            aria-label="weekly"
            value="weekly"
            checked={frequency === "weekly"}
            onChange={showConfirmDialog}
          />
          <input
            className="join-item btn checked:bg-secondary checked:text-secondary-content"
            type="radio"
            name="backupfreq"
            aria-label="monthly"
            value="monthly"
            checked={frequency === "monthly"}
            onChange={showConfirmDialog}
          />
        </div>
      </div>
      <div className="flex flex-col p-4">
        <progress
          className="progress progress-info w-56 "
          value={progress}
          max="100"
        ></progress>
        <button
          className="mt-4 bg-blue-500 text-white px-4 py-2 rounded"
          onClick={doExport}
        >
          Export
        </button>
      </div>
    </div>
  );
};
