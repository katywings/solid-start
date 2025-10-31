export { getServerFunctionMeta } from "../shared/serverFunction.ts";
export { createHandler } from "./handler.ts";
export { defineRequestHandler } from "./requestHandler.ts";
export { StartServer } from "./StartServer.tsx";

/**
 * Checks if user has set a redirect status in the response.
 * If not, falls back to the 302 (temporary redirect)
 */
// export function getExpectedRedirectStatus(response: ResponseStub): number {
//   if (response.status && validRedirectStatuses.has(response.status)) {
//     return response.status;
//   }

//   return 302;
// }
