import { APIResponse }                             from '@playwright/test';
import { BaseApiClient }                           from './BaseApiClient';
import { Post, CreatePostPayload, UpdatePostPayload } from '../models/Post';

export class PostsApiClient extends BaseApiClient {

  async getAllPosts(params?: { userId?: number; _limit?: number }): Promise<APIResponse> {
    return this.get('/posts', params as Record<string, number>);
  }

  async getPostById(id: number): Promise<APIResponse> {
    return this.get(`/posts/${id}`);
  }

  async createPost(payload: CreatePostPayload): Promise<APIResponse> {
    return this.post('/posts', payload);
  }

  async updatePost(id: number, payload: Post): Promise<APIResponse> {
    return this.put(`/posts/${id}`, payload);
  }

  async patchPost(id: number, payload: UpdatePostPayload): Promise<APIResponse> {
    return this.patch(`/posts/${id}`, payload);
  }

  async deletePost(id: number): Promise<APIResponse> {
    return this.delete(`/posts/${id}`);
  }

  async getPostComments(postId: number): Promise<APIResponse> {
    return this.get(`/posts/${postId}/comments`);
  }
}
