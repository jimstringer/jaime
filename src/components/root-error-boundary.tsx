// The error boundry for root of browserrouter

import { useRouteError, isRouteErrorResponse, NavLink } from "react-router";

export function RootErrorBoundary() {
  let error = useRouteError();
  
  
  if (isRouteErrorResponse(error)) {
    return (
      <>
        <h1>
          {error.status} {error.statusText}
        </h1>
        <p>{error.data}</p>
        <NavLink to="/" className='btn' >Go Home</NavLink>
        
      </>
    );
  } else if (error instanceof Error) {
    return (
      <div>
        <h1>Error</h1>
        <NavLink to="/" className='btn' >Go Home</NavLink>
        <p>{error.message}</p>
        <p>The stack trace is:</p>
        <pre>{error.stack}</pre>
      </div>
    );
  } else {
    return (
      <div>
        <h1>Unknown Error</h1>
        <NavLink to="/" className='btn' >Go Home</NavLink>
      </div>
    );
  }
}