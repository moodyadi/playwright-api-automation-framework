/**
 * Shared constants used across the framework.
 * Keep magic numbers and strings here — never scattered in test files.
 */
export const HTTP_STATUS = {
  OK:                    200,
  CREATED:               201,
  NO_CONTENT:            204,
  BAD_REQUEST:           400,
  UNAUTHORIZED:          401,
  FORBIDDEN:             403,
  NOT_FOUND:             404,
  CONFLICT:              409,
  UNPROCESSABLE_ENTITY:  422,
  TOO_MANY_REQUESTS:     429,
  INTERNAL_SERVER_ERROR: 500,
} as const;

export const TAGS = {
  SMOKE:      '@smoke',
  REGRESSION: '@regression',
  CONTRACT:   '@contract',
  SECURITY:   '@security',
} as const;

export const TIMEOUTS = {
  SHORT:   5_000,
  DEFAULT: 15_000,
  LONG:    30_000,
} as const;
