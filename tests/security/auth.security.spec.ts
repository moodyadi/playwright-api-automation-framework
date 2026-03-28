/**
 * Security Tests — @security
 *
 * These validate security fundamentals — the kind of tests a senior
 * QA engineer adds to every API project.
 */
import { test, expect } from '../../src/fixtures';
import { AssertHelper } from '../../src/helpers/AssertHelper';
import { HTTP_STATUS }  from '../../config/constants';

test.describe('@security — API Security Checks', () => {

  test('GET /users/1 — response does not expose password or secrets', async ({ usersApi }) => {
    const res  = await usersApi.getUserById(1);
    const user = await res.json();
    AssertHelper.assertNoSensitiveFields(user);
  });

  test('GET /users — response headers include content-type application/json', async ({ usersApi }) => {
    const res     = await usersApi.getAllUsers({ _limit: 1 });
    const headers = res.headers();
    expect(headers['content-type']).toContain('application/json');
  });

  test('GET /users/1 — SQL injection in query param does not crash server', async ({ request }) => {
    const res = await request.get('https://jsonplaceholder.typicode.com/users', {
      params: { name: "' OR 1=1; DROP TABLE users; --" },
    });
    // Should handle gracefully — not crash with 500
    expect(res.status()).not.toBe(HTTP_STATUS.INTERNAL_SERVER_ERROR);
    console.log('SQL injection test status:', res.status());
  });

  test('GET /users/1 — XSS payload in query param does not reflect in response', async ({ request }) => {
    const xssPayload = '<script>alert("xss")</script>';
    const res = await request.get('https://jsonplaceholder.typicode.com/users', {
      params: { name: xssPayload },
    });
    expect(res.status()).not.toBe(HTTP_STATUS.INTERNAL_SERVER_ERROR);
    const text = await res.text();
    // Response must not reflect the raw script tag
    expect(text).not.toContain('<script>alert');
  });

  test('response time under load — 10 concurrent requests all succeed', async ({ usersApi }) => {
    const start   = Date.now();
    const results = await Promise.all(
      Array.from({ length: 10 }, (_, i) => usersApi.getUserById(i + 1))
    );
    const elapsed = Date.now() - start;

    for (const res of results) {
      expect(res.status()).toBe(HTTP_STATUS.OK);
    }
    console.log(`10 concurrent requests completed in ${elapsed}ms`);
  });
});
