import { APIRequestContext, APIResponse } from '@playwright/test';

export class BaseAPI {
  protected request: APIRequestContext;
  protected baseUrl: string;

  constructor(request: APIRequestContext, baseUrl: string) {
    this.request = request;
    this.baseUrl = baseUrl;
  }

  protected async handleResponse(response: APIResponse): Promise<any> {
    const status = response.status();
    const body = await response.json();
    return { status, body };
  }
}