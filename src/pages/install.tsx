export const Install = () => {

  // set in loader before redirect to prevent infinite loop
  //localStorage.setItem("installHelpShown", "true");

  return (
    <div className="container mx-auto">
      <h1 className="text-2xl font-bold">Install Help</h1>
      <p className="text-base-content/70">
        To install this app as a Progressive Web App (PWA) on your device,
        follow the instructions below based on your browser and device.
      </p>

      <div className="mt-4">
        <h2 className="text-xl font-semibold">For Android (Chrome)</h2>
        <ol className="list-decimal list-inside">
          <li>Open the app in Chrome.</li>
          <li>Tap the three-dot menu in the top-right corner.</li>
          <li>Select "Add to Home screen".</li>
          <li>Follow the prompts to add the app.</li>
        </ol>
      </div>

      <div className="mt-4">
        <h2 className="text-xl font-semibold">For iOS (Safari)</h2>
        <ol className="list-decimal list-inside">
          <li>Open the app in Safari.(you already have it open)</li>
          <li>Tap the menu icon (the 3 horizontal lines at the bottom, where you likely see github.io).</li>
          <li>Tap the share icon (square with an arrow pointing up).</li>
          <li>Scroll down and select "Add to Home Screen".</li>
          <li>NOTE: After adding to home screen , you can close the tab in the browser.</li>
          <li>Follow the prompts to add the app.</li>
        </ol>
      </div>

      <div className="mt-4">
        <h2 className="text-xl font-semibold">For Desktop (Chrome, Edge)</h2>
        <ol className="list-decimal list-inside">
          <li>Open the app in your browser.</li>
          <li>
            Click the install icon in the address bar or go to the browser menu
            and select "Install [App Name]".
          </li>
          <li>Follow the prompts to install the app.</li>
        </ol>
      </div>

      <p className="mt-4 text-base-content/70">
        After installation, you can launch the app from your home screen or
        desktop like any other application.
      </p>
    </div>
  );
};
