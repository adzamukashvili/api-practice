import { APIRequestContext } from '@playwright/test';
import { BaseAPI } from './base.api';

export class ProductsAPI extends BaseAPI {
  constructor(request: APIRequestContext, baseUrl: string) {
    super(request, baseUrl);
  }

  async getAllProducts() {
    const response = await this.request.get(`${this.baseUrl}/productsList`);
    return this.handleResponse(response);
  }

  async postAllProducts() {
    const response = await this.request.post(`${this.baseUrl}/productsList`);
    return this.handleResponse(response);
  }

  async getAllBrands() {
    const response = await this.request.get(`${this.baseUrl}/brandsList`);
    return this.handleResponse(response);
  }

  async putAllBrands() {
    const response = await this.request.put(`${this.baseUrl}/brandsList`);
    return this.handleResponse(response);
  }
}