/* Root page for reports. This will be a place to view various reports and charts based on the data. */
import { Outlet } from 'react-router';

export const SettingsRoot = () => {
  return (
    <div className="container mx-auto">
      <Outlet />
    </div>
  );
};