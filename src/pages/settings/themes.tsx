import { useEffect } from "react";
import { themeChange } from "theme-change";

export function Themes() {
  useEffect(() => {
    themeChange(false);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center gap-4 p-4">
      <h1 className="text-2xl font-bold">Themes</h1>
      <p className="mt-4">Select a theme for the application:</p>
          <button className="btn btn-outline " data-set-theme="jsdark">
            Dark
          </button>
          <button className="btn btn-outline" data-set-theme="nord">
            light
          </button>
    </div>
  );
}
