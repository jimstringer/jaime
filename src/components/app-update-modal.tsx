import { useRegisterSW } from "virtual:pwa-register/react";

const AppUpdateModal = () => {
  const { needRefresh, updateServiceWorker } = useRegisterSW();
  const dialog = document.querySelector<HTMLDialogElement>("#dlgupdate");
  if (needRefresh && dialog) dialog.showModal();
  return (
    <div className="flex">
      <dialog id="dlgupdate" className="modal">
        <div className="modal-box">
          <h3 className="font-bold text-lg">Update Available!</h3>
          <p className="py-4">A new version of the app is available.</p>
          <p className="py-4">Press Reload button to Upgrade</p>
          <div className="modal-action">
            <form method="dialog">
              {/* if there is a button in form, it will close the modal */}
              <button onClick={() => updateServiceWorker(true)}>Reload</button>
              <button className="btn">Close</button>
            </form>
          </div>
        </div>
      </dialog>
    </div>
  );
};

export default AppUpdateModal;
