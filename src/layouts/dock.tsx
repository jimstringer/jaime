import { useState } from "react";
import { useNavigate } from "react-router";

type TLocation = "/" | "/incomes" | "/settings" | "/reports";

export function Dock() {
  const navigate = useNavigate();
  const [location, setLocation] = useState<TLocation>("/");

  return (
    <div className="dock lg:hidden bg-neutral text-neutral-content">
      <button
        className={location === "/" ? "dock-active" : ""}
        onClick={() => {
          setLocation("/");
          navigate("/");
        }}
      >
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          version="1.1"
          id="svg3"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs id="defs3" />
          <g
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            strokeWidth="1.5"
            id="g3"
          >
            <path
              d="m 12.002,9.007 c -1.105,0 -2,0.672 -2,1.5 0,0.829 0.895,1.5 2,1.5 1.105,0 2,0.672 2,1.5 0,0.829 -0.896,1.5 -2,1.5 m 0,-6 c 0.87,0 1.612,0.417 1.886,1 m -1.886,-1 v -1 m 0,7 c -0.87,0 -1.612,-0.417 -1.886,-1 m 1.886,1 v 1"
              id="path1"
            />
            <path
              d="m 13,2.507 h -1 c -4.478,0 -6.718,0 -8.109,1.391 C 2.5,5.289 2.5,7.528 2.5,12.008 c 0,4.477 0,6.717 1.391,8.108 1.391,1.391 3.63,1.391 8.109,1.391 4.478,0 6.718,0 8.109,-1.391 1.391,-1.391 1.391,-3.63 1.391,-8.109 v -1"
              id="path2"
            />
            <path
              strokeLinejoin="round"
              d="M 16.488,7.492 20.663,3.315 M 21.488,6.971 21.369,3.88 c 0,-0.729 -0.435,-1.183 -1.227,-1.24 L 17.018,2.493"
              id="path3"
            />
          </g>
        </svg>
        <span className="dock-label">Expense</span>
      </button>

      <button
        className={location === "/incomes" ? "dock-active" : ""}
        onClick={() => {
          setLocation("/incomes");
          navigate("/incomes");
        }}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
        >
          <g
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            strokeWidth="1.5"
          >
            <path d="M12.002 9.007c-1.105 0-2 .672-2 1.5c0 .829.895 1.5 2 1.5s2 .672 2 1.5c0 .829-.896 1.5-2 1.5m0-6c.87 0 1.612.417 1.886 1m-1.886-1v-1m0 7c-.87 0-1.612-.417-1.886-1m1.886 1v1" />
            <path d="M13 2.507h-1c-4.478 0-6.718 0-8.109 1.391S2.5 7.528 2.5 12.008c0 4.477 0 6.717 1.391 8.108s3.63 1.391 8.109 1.391c4.478 0 6.718 0 8.109-1.391s1.391-3.63 1.391-8.109v-1" />
            <path
              strokeLinejoin="round"
              d="M21.488 2.493L17.313 6.67m-.825-3.656l.119 3.091c0 .729.435 1.183 1.227 1.24l3.124.147"
            />
          </g>
        </svg>
        <span className="dock-label">Income</span>
      </button>
      <button
        className={location === "/reports" ? "dock-active" : ""}
        onClick={() => {
          setLocation("/reports");
          navigate("/reports");
        }}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M14.828 14.828 21 21" />
          <path d="M21 16v5h-5" />
          <path d="m21 3-9 9-4-4-6 6" />
          <path d="M21 8V3h-5" />
        </svg>
        <span className="dock-label">Reports</span>
      </button>
      <button
        className={location === "/settings" ? "dock-active" : ""}
        onClick={() => {
          setLocation("/settings");
          navigate("/settings");
        }}
      >
        <svg
          className="size-[1.2em]"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
        >
          <g fill="currentColor" strokeLinejoin="miter" strokeLinecap="butt">
            <circle
              cx="12"
              cy="12"
              r="3"
              fill="none"
              stroke="currentColor"
              strokeLinecap="square"
              strokeMiterlimit="10"
              strokeWidth="2"
            ></circle>
            <path
              d="m22,13.25v-2.5l-2.318-.966c-.167-.581-.395-1.135-.682-1.654l.954-2.318-1.768-1.768-2.318.954c-.518-.287-1.073-.515-1.654-.682l-.966-2.318h-2.5l-.966,2.318c-.581.167-1.135.395-1.654.682l-2.318-.954-1.768,1.768.954,2.318c-.287.518-.515,1.073-.682,1.654l-2.318.966v2.5l2.318.966c.167.581.395,1.135.682,1.654l-.954,2.318,1.768,1.768,2.318-.954c.518.287,1.073.515,1.654.682l.966,2.318h2.5l.966-2.318c.581-.167,1.135-.395,1.654-.682l2.318.954,1.768-1.768-.954-2.318c.287-.518.515-1.073.682-1.654l2.318-.966Z"
              fill="none"
              stroke="currentColor"
              strokeLinecap="square"
              strokeMiterlimit="10"
              strokeWidth="2"
            ></path>
          </g>
        </svg>
        <span className="dock-label">Settings</span>
      </button>
    </div>
  );
}
