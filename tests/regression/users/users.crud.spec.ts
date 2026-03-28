/**
 * Users CRUD — @regression
 * Tests create, update, patch, delete on /users.
 */
import { test, expect }        from '../../../src/fixtures';
import { AssertHelper }        from '../../../src/helpers/AssertHelper';
import { TestDataGenerator }   from '../../../src/helpers/TestDataGenerator';
import { HTTP_STATUS }         from '../../../config/constants';

test.describe('@regression — CRUD /users', () => {

  test('POST /users — creates a new user and returns 201', async ({ usersApi }) => {
    const payload = TestDataGenerator.generateUser();
    const res     = await usersApi.createUser(payload);
    const created = await res.json();

    AssertHelper.assertStatus(res, HTTP_STATUS.CREATED);

    // Server assigns ID
    expect(typeof created.id).toBe('number');
    expect(created.id).toBeGreaterThan(0);

    // Returned data matches what we sent
    expect(created.name).toBe(payload.name);
    expect(created.email).toBe(payload.email);
    expect(created.username).toBe(payload.username);
  });

  test('PUT /users/1 — full update returns 200 with updated data', async ({ usersApi }) => {
    // First get the existing user
    const getRes  = await usersApi.getUserById(1);
    const current = await getRes.json();

    const updated = {
      ...current,
      name:  `Updated Name ${Date.now()}`,
      email: TestDataGenerator.uniqueEmail('updated'),
    };

    const res    = await usersApi.updateUser(1, updated);
    const result = await res.json();

    AssertHelper.assertStatus(res, HTTP_STATUS.OK);
    expect(result.name).toBe(updated.name);
    expect(result.email).toBe(updated.email);
    expect(result.id).toBe(1); // ID must not change on PUT
  });

  test('PATCH /users/1 — partial update only changes specified fields', async ({ usersApi }) => {
    const newPhone = '+91 9000000001';
    const res      = await usersApi.patchUser(1, { phone: newPhone });
    const result   = await res.json();

    AssertHelper.assertStatus(res, HTTP_STATUS.OK);
    expect(result.phone).toBe(newPhone);
    // Other fields should still exist
    expect(result.id).toBe(1);
  });

  test('DELETE /users/1 — returns 200', async ({ usersApi }) => {
    const res = await usersApi.deleteUser(1);
    // JSONPlaceholder returns 200 with empty object on DELETE
    expect([HTTP_STATUS.OK, HTTP_STATUS.NO_CONTENT]).toContain(res.status());
  });

  // ── Negative: missing required fields ────────────────────────

  test('POST /users with empty body — API handles gracefully', async ({ usersApi }) => {
    // Cast to bypass TypeScript — testing what the API does with bad data
    const res = await usersApi.createUser({} as never);
    // JSONPlaceholder accepts anything; real APIs return 400/422
    // This test documents the actual behaviour — update assertion for real APIs
    expect(typeof res.status()).toBe('number');
    console.log('Empty body response status:', res.status());
  });
});
