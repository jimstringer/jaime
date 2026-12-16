import { Outlet } from "react-router";
import { Toaster } from "sonner";
//import { Navbar } from './navbar';
import AppUpdateModal from "../components/app-update-modal";
import { Dock } from "./dock";
import { Sidebar } from "./sidebar";
import { Header } from "./header";
import AppBackupModal from "../components/app-backup-modal";

export const RootLayout = () => {
  return (
    <div className="flex min-h-screen bg-base-100 text-base-content">
      <Sidebar />
      <AppUpdateModal />
      <AppBackupModal />
      <Toaster position="top-right" duration={3000} />
      <main className="flex-1 overflow-y-auto p-4 pb-20 lg:pb-6">
        <Header />
        <Outlet />
      </main>
      <Dock />
    </div>
  );
};
