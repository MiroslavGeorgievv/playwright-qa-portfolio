
import { test, expect } from '@playwright/test';

const API_URL = 'https://reqres.in/api/users';

// Reusable API helper functions

async function getUserById(request, userId) {
    return await request.get(`${API_URL}/${userId}`);
}

async function createUser(request, userData) {
    return await request.post(API_URL, {
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
        },
        data: userData
    });
}

async function updateUser(request, userId, userData) {
    return await request.put(`${API_URL}/${userId}`, {
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
        },
        data: userData
    });
}

async function patchUser(request, userId, userData) {
    return await request.patch(`${API_URL}/${userId}`, {
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
        },
        data: userData
    });
}

async function deleteUser(request, userId) {
    return await request.delete(`${API_URL}/${userId}`);
}

test.describe('ReqRes Users API tests @api', () => {

    // Positive API tests
    test('Create a new user successfully', async ({ request }) => {
        const userData = {
            name: 'Miroslav',
            job: 'QA Engineer'
        };

        const response = await createUser(request, userData);

        expect(response.status()).toBe(201);
        expect(response.headers()['content-type']).toContain('application/json');

        const body = await response.json();

        expect(body.name).toBe(userData.name);
        expect(body.job).toBe(userData.job);
        expect(body.id).toBeTruthy();
        expect(body.createdAt).toBeTruthy();
    });

    test('Update an existing user with PUT', async ({ request }) => {
        const userData = {
            name: 'Miroslav',
            job: 'QA Engineer'
        };

        const response = await updateUser(request, 2, userData);

        expect(response.status()).toBe(200);
        expect(response.headers()['content-type']).toContain('application/json');

        const body = await response.json();

        expect(body.name).toBe(userData.name);
        expect(body.job).toBe(userData.job);
        expect(body.updatedAt).toBeTruthy();
    });

    test('Update user job with PATCH', async ({ request }) => {
        const userData = {
            job: 'Senior QA Engineer'
        };

        const response = await patchUser(request, 2, userData);

        expect(response.status()).toBe(200);
        expect(response.headers()['content-type']).toContain('application/json');

        const body = await response.json();

        expect(body.job).toBe(userData.job);
        expect(body.updatedAt).toBeTruthy();
    });

    test('Delete an existing user', async ({ request }) => {
        const response = await deleteUser(request, 2);

        expect(response.status()).toBe(204);
    });

    // Negative API tests
    test('Get non-existing user returns 404', async ({ request }) => {
        const response = await getUserById(request, 9999);

        expect(response.status()).toBe(404);

        const body = await response.json();

        expect(body).toEqual({});
    });

});