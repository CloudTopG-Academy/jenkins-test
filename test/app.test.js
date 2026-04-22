const request = require('supertest');
const app = require('../app');

describe('NovaShop Jenkins Demo', () => {
  test('GET / should return live message', async () => {
    const res = await request(app).get('/');
    expect(res.statusCode).toBe(200);
    expect(res.text).toContain('Cloud Top G Jenkins Demo is live');
  });

  test('GET /health should return ok status', async () => {
    const res = await request(app).get('/health');
    expect(res.statusCode).toBe(200);
    expect(res.body.status).toBe('ok');
  });
});
