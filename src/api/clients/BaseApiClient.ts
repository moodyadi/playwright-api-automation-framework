import { APIRequestContext, APIResponse } from '@playwright/test';
import { Logger }                         from '../../utils/Logger';

/**
 * BaseApiClient — all API clients extend this.
 *
 * Why this pattern?
 *   - One place to add auth headers, retry logic, logging, error handling
 *   - Test files never call request.get() directly — they use typed methods
 *   - When the auth mechanism changes, update BaseApiClient only
 */
export abstract class BaseApiClient {
  protected readonly request: APIRequestContext;
  protected readonly baseUrl: string;
  protected readonly log:     Logger;

  constructor(request: APIRequestContext, baseUrl: string) {
    this.request = request;
    this.baseUrl = baseUrl;
    this.log      = new Logger(this.constructor.name);
  }

  // ── Private: build headers for every request ─────────────────────
  private buildHeaders(extra: Record<string, string> = {}): Record<string, string> {
    return {
      'Content-Type': 'application/json',
      'Accept':       'application/json',
      // Inject API key if available (won't break if empty)
      ...(process.env.API_KEY ? { 'x-api-key': process.env.API_KEY } : {}),
      ...extra,
    };
  }

  // ── Protected HTTP methods ────────────────────────────────────────

  protected async get(
    endpoint:  string,
    params?:   Record<string, string | number | boolean>,
    headers?:  Record<string, string>,
  ): Promise<APIResponse> {
    const url = `${this.baseUrl}${endpoint}`;
    this.log.request('GET', url, undefined, params);
    const res = await this.request.get(url, {
      headers: this.buildHeaders(headers),
      params,
    });
    this.log.response(res.status(), url);
    return res;
  }

  protected async post(
    endpoint: string,
    data:     unknown,
    headers?: Record<string, string>,
  ): Promise<APIResponse> {
    const url = `${this.baseUrl}${endpoint}`;
    this.log.request('POST', url, data);
    const res = await this.request.post(url, {
      headers: this.buildHeaders(headers),
      data,
    });
    this.log.response(res.status(), url);
    return res;
  }

  protected async put(
    endpoint: string,
    data:     unknown,
    headers?: Record<string, string>,
  ): Promise<APIResponse> {
    const url = `${this.baseUrl}${endpoint}`;
    this.log.request('PUT', url, data);
    const res = await this.request.put(url, {
      headers: this.buildHeaders(headers),
      data,
    });
    this.log.response(res.status(), url);
    return res;
  }

  protected async patch(
    endpoint: string,
    data:     unknown,
    headers?: Record<string, string>,
  ): Promise<APIResponse> {
    const url = `${this.baseUrl}${endpoint}`;
    this.log.request('PATCH', url, data);
    const res = await this.request.patch(url, {
      headers: this.buildHeaders(headers),
      data,
    });
    this.log.response(res.status(), url);
    return res;
  }

  protected async delete(
    endpoint: string,
    headers?: Record<string, string>,
  ): Promise<APIResponse> {
    const url = `${this.baseUrl}${endpoint}`;
    this.log.request('DELETE', url);
    const res = await this.request.delete(url, {
      headers: this.buildHeaders(headers),
    });
    this.log.response(res.status(), url);
    return res;
  }
}
