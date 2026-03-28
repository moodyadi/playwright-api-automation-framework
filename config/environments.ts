/**
 * Centralised environment configuration.
 * All tests read from here — never from process.env directly.
 * Changing an environment only requires updating this file or the .env file.
 */
export const ENV = {
  name:           process.env.ENV             || 'local',
  baseUrl:        process.env.BASE_URL        || 'https://jsonplaceholder.typicode.com',
  apiVersion:     process.env.API_VERSION     || 'v1',
  apiKey:         process.env.API_KEY         || '',
  requestTimeout: Number(process.env.REQUEST_TIMEOUT) || 15_000,
  isCI:           process.env.CI === 'true',
} as const;
