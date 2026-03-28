import { expect, APIResponse } from '@playwright/test';

/**
 * AssertHelper — semantic assertion wrappers.
 *
 * Instead of spreading expect() calls through test files,
 * we centralise them here with meaningful names and messages.
 * This makes test code read like plain English.
 */
export class AssertHelper {

  // ── Status assertions ────────────────────────────────────────────

  static assertStatus(res: APIResponse, expected: number): void {
    expect(res.status(), `Expected HTTP ${expected}, got ${res.status()}`).toBe(expected);
  }

  static assertOk(res: APIResponse): void {
    expect(res.ok(), `Expected a 2xx response, got ${res.status()}`).toBeTruthy();
  }

  // ── Field existence ──────────────────────────────────────────────

  static assertHasFields(obj: Record<string, unknown>, fields: string[]): void {
    for (const field of fields) {
      expect(obj, `Response should have field: ${field}`).toHaveProperty(field);
    }
  }

  static assertNoSensitiveFields(obj: Record<string, unknown>): void {
    const sensitive = ['password', 'passwordHash', 'secret', 'token', 'ssn', 'creditCard'];
    for (const field of sensitive) {
      expect(Object.keys(obj), `Sensitive field "${field}" must not be in response`)
        .not.toContain(field);
    }
  }

  // ── Type checks ──────────────────────────────────────────────────

  static assertTypes(obj: Record<string, unknown>, schema: Record<string, string>): void {
    for (const [field, expectedType] of Object.entries(schema)) {
      expect(
        typeof obj[field],
        `Field "${field}" should be type ${expectedType}, got ${typeof obj[field]}`
      ).toBe(expectedType);
    }
  }

  // ── Array assertions ─────────────────────────────────────────────

  static assertNonEmptyArray(value: unknown[], label = 'array'): void {
    expect(Array.isArray(value), `${label} should be an array`).toBe(true);
    expect(value.length, `${label} should not be empty`).toBeGreaterThan(0);
  }

  static assertAllMatch<T>(
    items: T[],
    predicate: (item: T) => boolean,
    message: string,
  ): void {
    expect(items.every(predicate), message).toBe(true);
  }

  // ── Performance ──────────────────────────────────────────────────

  static assertResponseTime(startMs: number, limitMs: number, label = 'Request'): void {
    const elapsed = Date.now() - startMs;
    expect(elapsed, `${label} exceeded ${limitMs}ms (took ${elapsed}ms)`).toBeLessThan(limitMs);
  }

  // ── Response body helpers ────────────────────────────────────────

  static async parseAndAssertOk<T = Record<string, unknown>>(
    res: APIResponse,
    expectedStatus = 200,
  ): Promise<T> {
    AssertHelper.assertStatus(res, expectedStatus);
    const body = (await res.json()) as T;
    return body;
  }
}
