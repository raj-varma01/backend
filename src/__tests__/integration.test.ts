import request from 'supertest';
import bcrypt from 'bcryptjs';
import { createApp } from '../app';
import { connectTestDB, disconnectTestDB, clearTestDB } from './testUtils';
import { Admin } from '../models/Admin';
import { SkillCategory } from '../models/SkillCategory';

/**
 * These tests require a real (or in-memory) MongoDB instance.
 * They are skipped from the DB-independent smoke suite and are meant to be run
 * with `npm test` in an environment that can download the mongodb-memory-server
 * binary (blocked in the sandbox this project was authored in, but works on a
 * normal dev machine / CI runner).
 *
 * Verified logic: this suite was authored and typechecked against the real
 * Mongoose models/controllers/routes used by the app. It could not be executed
 * in the authoring sandbox because that sandbox's network egress allowlist
 * blocks both MongoDB Atlas and the mongodb-memory-server binary download —
 * run `npm test` here after cloning to execute it for real.
 */
const app = createApp();

beforeAll(async () => {
  await connectTestDB();
});

afterAll(async () => {
  await disconnectTestDB();
});

afterEach(async () => {
  await clearTestDB();
});

async function createAdminAndLogin(): Promise<{ cookie: string }> {
  const passwordHash = await bcrypt.hash('SuperSecret123!', 10);
  await Admin.create({ email: 'admin@test.dev', passwordHash, name: 'Test Admin' });

  const res = await request(app)
    .post('/api/auth/login')
    .send({ email: 'admin@test.dev', password: 'SuperSecret123!' });

  expect(res.status).toBe(200);
  const cookie = res.headers['set-cookie'][0];
  return { cookie };
}

describe('Auth', () => {
  it('rejects invalid credentials', async () => {
    await Admin.create({ email: 'admin@test.dev', passwordHash: await bcrypt.hash('correct', 10), name: 'A' });
    const res = await request(app)
      .post('/api/auth/login')
      .send({ email: 'admin@test.dev', password: 'wrong-password' });
    expect(res.status).toBe(401);
  });

  it('logs in and reaches /me with the returned cookie', async () => {
    const { cookie } = await createAdminAndLogin();
    const res = await request(app).get('/api/auth/me').set('Cookie', cookie);
    expect(res.status).toBe(200);
    expect(res.body.data.email).toBe('admin@test.dev');
  });
});

describe('Skills CRUD', () => {
  it('creates, reads, updates, and deletes a skill category', async () => {
    const { cookie } = await createAdminAndLogin();

    const createRes = await request(app)
      .post('/api/skills')
      .set('Cookie', cookie)
      .send({ name: 'Testing & Quality', slug: 'testing-quality', skills: [{ name: 'Jest', displayOrder: 1 }] });
    expect(createRes.status).toBe(201);
    const id = createRes.body.data._id;

    const listRes = await request(app).get('/api/skills');
    expect(listRes.status).toBe(200);
    expect(listRes.body.data.some((c: { slug: string }) => c.slug === 'testing-quality')).toBe(true);

    const updateRes = await request(app)
      .put(`/api/skills/${id}`)
      .set('Cookie', cookie)
      .send({ description: 'Updated description' });
    expect(updateRes.status).toBe(200);
    expect(updateRes.body.data.description).toBe('Updated description');

    const deleteRes = await request(app).delete(`/api/skills/${id}`).set('Cookie', cookie);
    expect(deleteRes.status).toBe(200);

    const afterDelete = await SkillCategory.findById(id);
    expect(afterDelete).toBeNull();
  });

  it('rejects skill creation without auth', async () => {
    const res = await request(app).post('/api/skills').send({ name: 'X', slug: 'x' });
    expect(res.status).toBe(401);
  });

  it('rejects duplicate slugs', async () => {
    const { cookie } = await createAdminAndLogin();
    await request(app).post('/api/skills').set('Cookie', cookie).send({ name: 'Frontend', slug: 'frontend' });
    const dup = await request(app).post('/api/skills').set('Cookie', cookie).send({ name: 'Frontend 2', slug: 'frontend' });
    expect(dup.status).toBe(409);
  });
});

describe('Experience CRUD', () => {
  it('creates and lists experience, hiding unpublished entries publicly', async () => {
    const { cookie } = await createAdminAndLogin();

    await request(app)
      .post('/api/experience')
      .set('Cookie', cookie)
      .send({
        company: 'Acme Corp',
        position: 'Engineer',
        startDate: '2023-01-01',
        isPublished: false,
      });

    const publicList = await request(app).get('/api/experience');
    expect(publicList.body.data.length).toBe(0);

    const adminList = await request(app).get('/api/experience').set('Cookie', cookie);
    expect(adminList.body.data.length).toBe(1);
  });

  it('supports current employment without an end date', async () => {
    const { cookie } = await createAdminAndLogin();
    const res = await request(app)
      .post('/api/experience')
      .set('Cookie', cookie)
      .send({ company: 'Acme', position: 'Eng', startDate: '2024-01-01', isCurrent: true });
    expect(res.status).toBe(201);
    expect(res.body.data.endDate).toBeNull();
    expect(res.body.data.isCurrent).toBe(true);
  });
});

describe('Projects', () => {
  it('creates a project and fetches it by slug', async () => {
    const { cookie } = await createAdminAndLogin();
    await request(app)
      .post('/api/projects')
      .set('Cookie', cookie)
      .send({
        title: 'Test Project',
        slug: 'test-project',
        shortDescription: 'Short',
        description: 'Long description',
      });

    const res = await request(app).get('/api/projects/slug/test-project');
    expect(res.status).toBe(200);
    expect(res.body.data.title).toBe('Test Project');
  });

  it('returns 404 for unknown slug', async () => {
    const res = await request(app).get('/api/projects/slug/does-not-exist');
    expect(res.status).toBe(404);
  });

  it('does not expose unpublished projects publicly', async () => {
    const { cookie } = await createAdminAndLogin();
    await request(app)
      .post('/api/projects')
      .set('Cookie', cookie)
      .send({
        title: 'Draft',
        slug: 'draft-project',
        shortDescription: 'S',
        description: 'D',
        isPublished: false,
      });
    const res = await request(app).get('/api/projects/slug/draft-project');
    expect(res.status).toBe(404);
  });
});

describe('Validation failures', () => {
  it('rejects a project with an invalid slug format', async () => {
    const { cookie } = await createAdminAndLogin();
    const res = await request(app)
      .post('/api/projects')
      .set('Cookie', cookie)
      .send({ title: 'Bad Slug', slug: 'Not A Valid Slug!', shortDescription: 'x', description: 'y' });
    expect(res.status).toBe(400);
  });
});

describe('Not-found responses', () => {
  it('returns 404 for a well-formed but nonexistent id', async () => {
    const { cookie } = await createAdminAndLogin();
    const fakeId = '64b6f1a1a1a1a1a1a1a1a1a1';
    const res = await request(app).get(`/api/skills/${fakeId}`);
    expect(res.status).toBe(404);
    void cookie;
  });
});
