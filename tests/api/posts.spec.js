// API tests using Playwright's request fixture against the public
// JSONPlaceholder sandbox API. Demonstrates GET/POST/PUT/DELETE coverage,
// status-code and response-body assertions.
const { test, expect } = require('@playwright/test');

const API = 'https://jsonplaceholder.typicode.com';

test.describe('Posts API', () => {
  test('GET /posts returns the full collection', async ({ request }) => {
    const res = await request.get(`${API}/posts`);
    expect(res.status()).toBe(200);
    const body = await res.json();
    expect(Array.isArray(body)).toBe(true);
    expect(body.length).toBe(100);
  });

  test('GET /posts/1 returns a single post with expected shape', async ({
    request,
  }) => {
    const res = await request.get(`${API}/posts/1`);
    expect(res.status()).toBe(200);
    const post = await res.json();
    expect(post).toMatchObject({
      id: 1,
      userId: expect.any(Number),
      title: expect.any(String),
      body: expect.any(String),
    });
  });

  test('POST /posts creates a resource', async ({ request }) => {
    const payload = { title: 'QA portfolio', body: 'created via Playwright', userId: 1 };
    const res = await request.post(`${API}/posts`, { data: payload });
    expect(res.status()).toBe(201);
    const created = await res.json();
    expect(created).toMatchObject(payload);
    expect(created.id).toBeTruthy();
  });

  test('PUT /posts/1 updates a resource', async ({ request }) => {
    const res = await request.put(`${API}/posts/1`, {
      data: { id: 1, title: 'updated', body: 'updated body', userId: 1 },
    });
    expect(res.status()).toBe(200);
    expect((await res.json()).title).toBe('updated');
  });

  test('DELETE /posts/1 removes a resource', async ({ request }) => {
    const res = await request.delete(`${API}/posts/1`);
    expect(res.status()).toBe(200);
  });
});
