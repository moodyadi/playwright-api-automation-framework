import { APIResponse }                          from '@playwright/test';
import { BaseApiClient }                        from './BaseApiClient';
import { User, CreateUserPayload, UpdateUserPayload } from '../models/User';

/**
 * UsersApiClient — typed wrapper for all /users endpoints.
 *
 * Tests import this class and call semantic methods like
 * getUserById(1) instead of request.get('/users/1').
 * This means if the endpoint path changes, one edit here fixes all tests.
 */
export class UsersApiClient extends BaseApiClient {

  async getAllUsers(params?: { _limit?: number; _page?: number }): Promise<APIResponse> {
    return this.get('/users', params as Record<string, number>);
  }

  async getUserById(id: number): Promise<APIResponse> {
    return this.get(`/users/${id}`);
  }

  async createUser(payload: CreateUserPayload): Promise<APIResponse> {
    return this.post('/users', payload);
  }

  async updateUser(id: number, payload: User): Promise<APIResponse> {
    return this.put(`/users/${id}`, payload);
  }

  async patchUser(id: number, payload: UpdateUserPayload): Promise<APIResponse> {
    return this.patch(`/users/${id}`, payload);
  }

  async deleteUser(id: number): Promise<APIResponse> {
    return this.delete(`/users/${id}`);
  }

  async getUserPosts(userId: number): Promise<APIResponse> {
    return this.get(`/users/${userId}/posts`);
  }
}
