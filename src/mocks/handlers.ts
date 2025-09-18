// MSW is started (see browser.ts), but we let the app's fetch interceptor
// in src/lib/apiRouter.ts implement the mock API. Keep handlers empty to
// avoid recursion or double interception.
export const handlers = [];


