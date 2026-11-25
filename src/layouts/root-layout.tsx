import { Outlet } from 'react-router';
import { Toaster } from 'sonner';
import { Navbar } from './navbar';
import AppUpdateModal from '../components/app-update-modal';

export const RootLayout = () => {
  return (
    <div className="flex h-screen flex-col">
      <Navbar />
      <AppUpdateModal />
        <main className="flex-1 overflow-y-auto p-4">
          <Outlet />
        </main>
        <Toaster position="top-center" />
    </div>
  );
};
