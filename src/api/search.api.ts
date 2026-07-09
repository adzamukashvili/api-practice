import { APIRequestContext } from '@playwright/test';
import { BaseAPI } from './base.api';

export class SearchAPI extends BaseAPI {
  constructor(request: APIRequestContext, baseUrl: string) {
    super(request, baseUrl);
  }

  async searchProduct(term: string) {
    const response = await this.request.post(`${this.baseUrl}/searchProduct`, {
      form: { search_product: term }
    });
    return this.handleResponse(response);
  }

  async searchProductWithoutParam() {
    const response = await this.request.post(`${this.baseUrl}/searchProduct`);
    return this.handleResponse(response);
  }
}