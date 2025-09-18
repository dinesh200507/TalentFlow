import { installFetchMock } from './apiRouter';

export const initializeMockApi = async () => {
  if (typeof window === 'undefined') return;
  // Install fetch-based mock API (dev only, but safe in all envs)
  installFetchMock();
  console.log('Mock API initialized with fetch interceptor');
};
