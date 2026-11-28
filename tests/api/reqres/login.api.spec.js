import { test, expect } from '@playwright/test';

const API_URL = 'https://reqres.in/api/login';

const invalidLoginCases = [
  {
    title: 'Missing password',
    payload: {
      email: 'eve.holt@reqres.in'
    }
  },
  {
    title: 'Missing email',
    payload: {
      password: 'cityslicka'
    }
  },
  {
    title: 'Empty body',
    payload: {}
  }
];

// Reusable API helper function
async function login(request, credentials) {
  return await request.post(API_URL, {
    headers: {
      'Content-Type': 'application/json',
      'Accept': 'application/json'
    },
    data: credentials
  });
}

test.describe('ReqRes Login API tests @api', () => {

  // Positive API test
  test('Login succeeds with valid credentials @smoke', async ({ request }) => {

    const response = await login(request, {
      email: 'eve.holt@reqres.in',
      password: 'cityslicka'
    });

    expect(response.status()).toBe(200);
    expect(response.headers()['content-type']).toContain('application/json');

    const body = await response.json();

    expect(body).toHaveProperty('token');
    expect(typeof body.token).toBe('string');
    expect(body.token.length).toBeGreaterThan(0);
  });

  // Negative API tests
  for (const testCase of invalidLoginCases) {

    test(`Login fails: ${testCase.title} @regression`, async ({ request }) => {

      const response = await login(request, testCase.payload);

      expect(response.status()).toBe(400);
      expect(response.headers()['content-type']).toContain('application/json');

      const body = await response.json();

      expect(body.error).toBeTruthy();
      expect(typeof body.error).toBe('string');
    });
  }

});