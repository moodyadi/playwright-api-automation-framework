/**
 * Smoke Tests — @smoke
 *
 * Run these first after every deployment.
 * Purpose: "Is the API even alive?" — fast, < 60 seconds.
 * These must pass before regression tests are triggered in CI.
 */
import { test, expect } from '../../src/fixtures';
import { HTTP_STATUS }  from '../../config/constants';

test.describe('@smoke — API Health Checks', () => {

  test('GET /users — API is reachable and returns data', async ({ usersApi }) => {
    const start = Date.now();
    const res   = await usersApi.getAllUsers({ _limit: 1 });

    expect(res.status()).toBe(HTTP_STATUS.OK);
    expect(res.ok()).toBeTruthy();

    const elapsed = Date.now() - start;
    expect(elapsed, `Health check took too long: ${elapsed}ms`).toBeLessThan(5000);

    const users = await res.json();
    expect(Array.isArray(users)).toBe(true);
    expect(users.length).toBeGreaterThan(0);
  });

  test('GET /posts — posts endpoint is healthy', async ({ postsApi }) => {
    const res = await postsApi.getAllPosts({ _limit: 1 });
    expect(res.status()).toBe(HTTP_STATUS.OK);
    const posts = await res.json();
    expect(Array.isArray(posts)).toBe(true);
  });

  test('GET /users/1 — single resource lookup works', async ({ usersApi }) => {
    const res  = await usersApi.getUserById(1);
    const user = await res.json();
    expect(res.status()).toBe(HTTP_STATUS.OK);
    expect(user.id).toBe(1);
    expect(user.name).toBeTruthy();
  });

  test('GET /posts/1 — single post lookup works', async ({ postsApi }) => {
    const res  = await postsApi.getPostById(1);
    const post = await res.json();
    expect(res.status()).toBe(HTTP_STATUS.OK);
    expect(post.id).toBe(1);
    expect(post.title).toBeTruthy();
  });
});
