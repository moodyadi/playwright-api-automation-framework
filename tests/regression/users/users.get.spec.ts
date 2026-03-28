/**
 * Users GET — @regression
 * Tests all read (GET) scenarios for the /users resource.
 */
import { test, expect }       from '../../../src/fixtures';
import { AssertHelper }       from '../../../src/helpers/AssertHelper';
import { HTTP_STATUS }        from '../../../config/constants';
import * as userData          from '../../../test-data/users.json';

test.describe('@regression — GET /users', () => {

  // ── Happy path ─────────────────────────────────────────────────

  test('returns all users as a non-empty array', async ({ usersApi }) => {
    const start = Date.now();
    const res   = await usersApi.getAllUsers();

    AssertHelper.assertStatus(res, HTTP_STATUS.OK);
    const users = await res.json();
    AssertHelper.assertNonEmptyArray(users, 'users list');
    AssertHelper.assertResponseTime(start, 3000, 'GET /users');
  });

  test('all users have required fields', async ({ usersApi }) => {
    const res   = await usersApi.getAllUsers();
    const users = await res.json();

    for (const user of users) {
      AssertHelper.assertHasFields(user, userData.requiredFields);
    }
  });

  test('pagination: _limit param restricts result count', async ({ usersApi }) => {
    const res   = await usersApi.getAllUsers({ _limit: 3 });
    const users = await res.json();

    expect(res.status()).toBe(HTTP_STATUS.OK);
    expect(users).toHaveLength(3);
  });

  // ── Data-driven: verify specific users ────────────────────────

  for (const tc of userData.validUsers) {
    test(`GET /users/${tc.id} — returns correct user data`, async ({ usersApi }) => {
      const res  = await usersApi.getUserById(tc.id);
      const user = await res.json();

      AssertHelper.assertStatus(res, HTTP_STATUS.OK);
      expect(user.id).toBe(tc.id);
      expect(user.name).toBe(tc.expectedName);
      expect(user.email).toBe(tc.expectedEmail);
    });
  }

  // ── Negative: invalid IDs ──────────────────────────────────────

  for (const invalidId of userData.invalidIds) {
    test(`GET /users/${invalidId} — returns 404 for invalid ID`, async ({ usersApi }) => {
      const res = await usersApi.getUserById(invalidId);
      // JSONPlaceholder returns 404 for out-of-range IDs
      expect([HTTP_STATUS.NOT_FOUND, HTTP_STATUS.BAD_REQUEST]).toContain(res.status());
    });
  }

  // ── Related resource ──────────────────────────────────────────

  test("GET /users/1/posts — returns user's posts", async ({ usersApi }) => {
    const res   = await usersApi.getUserPosts(1);
    const posts = await res.json();

    AssertHelper.assertStatus(res, HTTP_STATUS.OK);
    AssertHelper.assertNonEmptyArray(posts, "user's posts");
    AssertHelper.assertAllMatch(
      posts,
      (p: { userId: number }) => p.userId === 1,
      'All returned posts should belong to userId 1',
    );
  });
});
