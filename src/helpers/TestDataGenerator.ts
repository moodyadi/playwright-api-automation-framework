import { CreateUserPayload } from '../api/models/User';
import { CreatePostPayload } from '../api/models/Post';

/**
 * TestDataGenerator — produces unique, realistic test data.
 *
 * Using timestamps ensures no two test runs share the same data,
 * which is critical for parallel test execution.
 */
export class TestDataGenerator {

  static uniqueEmail(prefix = 'testuser'): string {
    return `${prefix}.${Date.now()}@testmail.automation.com`;
  }

  static uniqueString(prefix = 'test', length = 8): string {
    return `${prefix}_${Math.random().toString(36).substring(2, 2 + length)}`;
  }

  static randomInt(min = 1, max = 100): number {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  static generateUser(overrides: Partial<CreateUserPayload> = {}): CreateUserPayload {
    const unique = Date.now();
    return {
      name:     `Test User ${unique}`,
      username: `testuser_${unique}`,
      email:    TestDataGenerator.uniqueEmail(),
      address: {
        street:  '123 Automation Lane',
        suite:   'Suite 400',
        city:    'Pune',
        zipcode: '411001',
        geo: { lat: '18.5204', lng: '73.8567' },
      },
      phone:   `+91 ${TestDataGenerator.randomInt(7000000000, 9999999999)}`,
      website: 'https://example-automation.com',
      company: {
        name:        `Automation Corp ${unique}`,
        catchPhrase: 'Quality at Scale',
        bs:          'testing automation pipelines',
      },
      ...overrides,
    };
  }

  static generatePost(overrides: Partial<CreatePostPayload> = {}): CreatePostPayload {
    const unique = Date.now();
    return {
      userId: TestDataGenerator.randomInt(1, 10),
      title:  `Automated Test Post ${unique}`,
      body:   `This post was created by automated testing at ${new Date().toISOString()}`,
      ...overrides,
    };
  }

  // Generate multiple items
  static generateUsers(count: number): CreateUserPayload[] {
    return Array.from({ length: count }, () => TestDataGenerator.generateUser());
  }

  static generatePosts(count: number, userId: number): CreatePostPayload[] {
    return Array.from({ length: count }, () =>
      TestDataGenerator.generatePost({ userId }));
  }
}
