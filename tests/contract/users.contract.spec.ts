/**
 * Contract Tests — @contract
 *
 * These tests verify the API response STRUCTURE matches our agreed contract.
 * If the API team renames a field or changes a type, these tests catch it
 * BEFORE the change reaches production and breaks downstream consumers.
 *
 * Think of this as your API "schema safety net".
 */
import { test, expect }     from '../../src/fixtures';
import { SchemaValidator,
         USER_SCHEMA }      from '../../src/helpers/SchemaValidator';
import { AssertHelper }     from '../../src/helpers/AssertHelper';
import { HTTP_STATUS }      from '../../config/constants';

test.describe('@contract — Users API Contract', () => {

  test('GET /users/1 — response matches User schema', async ({ usersApi }) => {
    const res  = await usersApi.getUserById(1);
    const user = await res.json();

    AssertHelper.assertStatus(res, HTTP_STATUS.OK);
    SchemaValidator.validate(user, USER_SCHEMA, 'User');
  });

  test('GET /users — every user in list matches schema', async ({ usersApi }) => {
    const res   = await usersApi.getAllUsers({ _limit: 5 });
    const users = await res.json();

    AssertHelper.assertStatus(res, HTTP_STATUS.OK);
    for (const user of users) {
      SchemaValidator.validate(user, USER_SCHEMA, 'User');
    }
  });

  test('GET /users/1 — email is a valid email format', async ({ usersApi }) => {
    const res  = await usersApi.getUserById(1);
    const user = await res.json();

    expect(user.email).toMatch(/^[^\s@]+@[^\s@]+\.[^\s@]+$/);
  });

  test('GET /users/1 — id is a positive integer', async ({ usersApi }) => {
    const res  = await usersApi.getUserById(1);
    const user = await res.json();

    expect(Number.isInteger(user.id)).toBe(true);
    expect(user.id).toBeGreaterThan(0);
  });

  test('GET /users/1 — no sensitive fields in response', async ({ usersApi }) => {
    const res  = await usersApi.getUserById(1);
    const user = await res.json();
    AssertHelper.assertNoSensitiveFields(user);
  });

  test('GET /users/1 — address has required nested fields', async ({ usersApi }) => {
    const res  = await usersApi.getUserById(1);
    const user = await res.json();

    expect(user.address).toBeDefined();
    AssertHelper.assertHasFields(user.address, ['street', 'suite', 'city', 'zipcode', 'geo']);
    AssertHelper.assertHasFields(user.address.geo, ['lat', 'lng']);
  });

  test('POST /users — created response includes server-assigned id', async ({ usersApi }) => {
    const res     = await usersApi.createUser({
      name: 'Contract Test User', username: 'contracttest',
      email: 'contract@test.com',
      address: { street: '1 Test St', suite: '', city: 'Pune', zipcode: '411001', geo: { lat: '0', lng: '0' } },
      phone: '+91 9000000000', website: 'test.com',
      company: { name: 'Test Co', catchPhrase: '', bs: '' },
    });
    const created = await res.json();

    AssertHelper.assertStatus(res, HTTP_STATUS.CREATED);
    expect(created).toHaveProperty('id');
    expect(typeof created.id).toBe('number');
  });
});
