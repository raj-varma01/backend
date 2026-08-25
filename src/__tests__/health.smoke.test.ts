import request from 'supertest';
import { createApp } from '../app';

describe('GET /api/health (no DB connection required)', () => {
  it('responds with 200 and success:true even when DB is not connected', async () => {
    const app = createApp();
    const res = await request(app).get('/api/health');
    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data.status).toBe('ok');
    expect(res.body.data.db).toBe('disconnected');
  });
});

describe('404 handler', () => {
  it('returns a structured 404 for unknown routes', async () => {
    const app = createApp();
    const res = await request(app).get('/api/does-not-exist');
    expect(res.status).toBe(404);
    expect(res.body.success).toBe(false);
    expect(res.body.error.code).toBe('ROUTE_NOT_FOUND');
  });
});

describe('Auth: missing token', () => {
  it('rejects protected admin routes without a token', async () => {
    const app = createApp();
    const res = await request(app).post('/api/skills').send({ name: 'Test', slug: 'test' });
    expect(res.status).toBe(401);
    expect(res.body.success).toBe(false);
  });
});

describe('Validation', () => {
  it('rejects login with malformed body', async () => {
    const app = createApp();
    const res = await request(app).post('/api/auth/login').send({ email: 'not-an-email' });
    expect(res.status).toBe(400);
    expect(res.body.error.code).toBe('VALIDATION_ERROR');
  });

  it('rejects an invalid mongo id on GET /api/skills/:id', async () => {
    const app = createApp();
    const res = await request(app).get('/api/skills/not-a-valid-id');
    expect(res.status).toBe(400);
    expect(res.body.error.code).toBe('VALIDATION_ERROR');
  });
});
