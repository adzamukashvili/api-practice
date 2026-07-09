import { APIRequestContext } from '@playwright/test';
import { BaseAPI } from './base.api';
import { UserFactory, UserData } from '../fixtures/user.factory';

export class UsersAPI extends BaseAPI {
  constructor(request: APIRequestContext, baseUrl: string) {
    super(request, baseUrl);
  }

  async createAccount(userData: UserData) {
    const formData = {
      ...userData,
      firstname: userData.first_name,
      lastname: userData.last_name
    }
    const response = await this.request.post(`${this.baseUrl}/createAccount`, {
      form: formData as any
    });
    return this.handleResponse(response);
  }

  async verifyLogin(email?: string, password?: string) {
    const formaData: Record<string, string> = {};
    if (email) formaData.email = email;
    if (password) formaData.password = password;

    const response = await this.request.post(`${this.baseUrl}/verifyLogin`, {
      form: formaData
    });
    return this.handleResponse(response);
  }

  async verifyLoginDelete() {
    const response = await this.request.delete(`${this.baseUrl}/verifyLogin`);
    return this.handleResponse(response);
  }

  async createAccountAndGetCredentials() {
    const userData = UserFactory.generate();
    const result = await this.createAccount(userData);
    return { result, userData };
  }

  async deleteAccount(email: string, password: string) {
    const response = await this.request.delete(`${this.baseUrl}/deleteAccount`, {
      form: { email, password }
    });
    return this.handleResponse(response);
  }

  async updateAccount(email: string, password: string, updatedData: Partial<UserData>) {
    const response = await this.request.put(`${this.baseUrl}/updateAccount`, {
      form: { email, password, ...updatedData }
    });
    return this.handleResponse(response);
  }

  async getUserDetailByEmail(email: string) {
    const response = await this.request.get(`${this.baseUrl}/getUserDetailByEmail`, {
      params: { email }
    });
    return this.handleResponse(response);
  }

  validateUserSchema(actualData: any, expectedUser: UserData): boolean {
    const requiredFields: (keyof UserData)[] = [
      'email', 'first_name', 'last_name', 'address1', 
      'city', 'state', 'country', 'zipcode'
    ];

    for (const field of requiredFields) {
      if (!actualData[field]) {
        throw new Error(`Validation Error: Missing or empty field '${field}'`);
      }
      if (typeof actualData[field] !== 'string') {
        throw new Error(`Validation Error: Field '${field}' expected string, got ${typeof actualData[field]}`);
      }
    }

    if (actualData.email !== expectedUser.email) {
      throw new Error(`Validation Error: Email mismatch. Expected ${expectedUser.email}, got ${actualData.email}`);
    }

    return true;
  }
}