import type { LoaderFunctionArgs } from "react-router";

export async function backupMiddleware({ request }: LoaderFunctionArgs, next: () => Promise<unknown>) {
  console.log(request.method, request.url);
  // You can add any logic here that you want to run before the route's loader or action is called.
  // check if backup notification needs to be shown
  
  await next();
  
  console.log(`Finished ${request.method} ${request.url}`);
}
