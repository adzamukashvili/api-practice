// src/tests/users.spec.ts
import { test, expect } from '@playwright/test';
import { UsersAPI } from '../src/api/users.api';
import { UserFactory } from '../src/fixtures/user.factory';

test.describe('User Account & Login Flow', () => {
  let usersAPI: UsersAPI;

  test.beforeEach(async ({ request }) => {
    usersAPI = new UsersAPI(request, 'https://automationexercise.com/api');
  });

  test('API 11, 7, 13, 14, 12: Full Lifecycle (Create -> Login -> Update -> Get -> Delete)', async () => {
    const generatedUser = UserFactory.generate();

    // 11 - Create Account
    const createResponse = await usersAPI.createAccount(generatedUser);   
    expect(createResponse.status).toBe(200);
    expect(createResponse.body.responseCode).toBe(201);
    
    // 7 - Verify Login
    const loginResponse = await usersAPI.verifyLogin(generatedUser.email, generatedUser.password);
    expect(loginResponse.status).toBe(200);
    expect(loginResponse.body.responseCode).toBe(200);
    expect(loginResponse.body.message).toContain('User exists');

    // 13 - Update Account
    const updateResponse = await usersAPI.updateAccount(generatedUser.email, generatedUser.password, { name: 'Updated Name' });
    expect(updateResponse.status).toBe(200);
    expect(updateResponse.body.responseCode).toBe(200);
    expect(updateResponse.body.message).toBe('User updated!');

    // 14 - Get User Details
    const getUserResponse = await usersAPI.getUserDetailByEmail(generatedUser.email);
    expect(getUserResponse.status).toBe(200);
    
    const userData = getUserResponse.body.user;
    const isValidUser = usersAPI.validateUserSchema(userData, generatedUser);
    expect(isValidUser).toBe(true);

    // 12 - Delete Account
    const deleteResponse = await usersAPI.deleteAccount(generatedUser.email, generatedUser.password);
    expect(deleteResponse.status).toBe(200);
    expect(deleteResponse.body.message).toContain('Account deleted');
  });

  test('API 8: POST To Verify Login without email parameter', async () => {
    const { status, body } = await usersAPI.verifyLogin('', 'any_password');
    
    expect(status).toBe(200);
    expect(body.responseCode).toBe(400);
    expect(body.message).toContain('missing');
  });

  test('API 9: DELETE To Verify Login', async () => {
    const { status, body } = await usersAPI.verifyLoginDelete();
    
    expect(status).toBe(200);
    expect(body.responseCode).toBe(405);
    expect(body.message).toContain('not supported');
  });

  test('API 10: POST To Verify Login with invalid details', async () => {
    const { status, body } = await usersAPI.verifyLogin('nonexistent@test.com', 'wrongpassword');
    
    expect(status).toBe(200);
    expect(body.responseCode).toBe(404);
    expect(body.message).toContain('not found');
  });
});