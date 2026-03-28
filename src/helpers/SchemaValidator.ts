import { expect } from '@playwright/test';

/**
 * SchemaValidator — validates response bodies match expected contracts.
 *
 * In production, teams often use Zod or JSON Schema for this.
 * This is a lightweight version that covers 90% of real use cases.
 */

// Minimal schema definition
export type FieldType = 'string' | 'number' | 'boolean' | 'object' | 'array' | 'null';
export interface SchemaField {
  type:     FieldType;
  required: boolean;
  nullable?: boolean;
}
export type Schema = Record<string, SchemaField>;

export const USER_SCHEMA: Schema = {
  id:       { type: 'number',  required: true },
  name:     { type: 'string',  required: true },
  username: { type: 'string',  required: true },
  email:    { type: 'string',  required: true },
  address:  { type: 'object',  required: true },
  phone:    { type: 'string',  required: true },
  website:  { type: 'string',  required: true },
  company:  { type: 'object',  required: true },
};

export const POST_SCHEMA: Schema = {
  id:     { type: 'number', required: true },
  userId: { type: 'number', required: true },
  title:  { type: 'string', required: true },
  body:   { type: 'string', required: true },
};

export class SchemaValidator {

  static validate(obj: Record<string, unknown>, schema: Schema, label: string): void {
    for (const [field, def] of Object.entries(schema)) {

      if (def.required) {
        expect(
          Object.prototype.hasOwnProperty.call(obj, field),
          `[Schema:${label}] Required field "${field}" is missing`
        ).toBe(true);
      }

      if (!(field in obj)) continue; // optional field not present — skip

      const actualType = Array.isArray(obj[field]) ? 'array' : typeof obj[field];

      if (obj[field] === null && def.nullable) continue;

      expect(
        actualType,
        `[Schema:${label}] Field "${field}" should be ${def.type}, got ${actualType}`
      ).toBe(def.type);
    }
  }
}
