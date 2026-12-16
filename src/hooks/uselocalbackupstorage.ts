import { useEffect, useState } from "react";
import type { BackupSchedule } from "../types/jsbudgettypes";

type LocalBackupStorageHook<BackupSchedule> = [BackupSchedule, React.Dispatch<React.SetStateAction<BackupSchedule>>];

export function useLocalBackupStorage(initialValue: BackupSchedule | null): LocalBackupStorageHook<BackupSchedule> {
  const key = "backupSchedule"; // Use a fixed key for backup schedule
  const [value, setValue] = useState(() => {
    const saved = localStorage.getItem(key);
    return saved === null ? initialValue : JSON.parse(saved);
  });

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);

  return [value, setValue];
}
