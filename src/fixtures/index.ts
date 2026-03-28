import { test as base } from '@playwright/test';
import { UsersApiClient } from '../api/clients/UsersApiClient';
import { PostsApiClient } from '../api/clients/PostsApiClient';
import { ENV }            from '../../config/environments';

/**
 * Custom fixtures — extend base Playwright test with typed API clients.
 *
 * Every test file imports { test, expect } from here instead of @playwright/test.
 * This means every test automatically gets fully-configured API clients
 * without any setup boilerplate.
 */
type ApiFixtures = {
  usersApi: UsersApiClient;
  postsApi: PostsApiClient;
};

export const test = base.extend<ApiFixtures>({

  usersApi: async ({ request }, use) => {
    const client = new UsersApiClient(request, ENV.baseUrl);
    await use(client);
    // teardown runs here after each test (if needed in future)
  },

  postsApi: async ({ request }, use) => {
    const client = new PostsApiClient(request, ENV.baseUrl);
    await use(client);
  },

});

export { expect } from '@playwright/test';
