const request = require('supertest'); const app = require('../server.js'); const User = require('../server/src/models/User.js'); const { mongoose } = require('mongoose');

let server;
let api;

beforeAll(() => {
  server = app.listen(0);
  api = request.agent(server);
});

afterAll(async () => {
  await User.deleteMany({});
  await mongoose.connection.close();
  server.close();
});

describe('Authentication API', () => {
  beforeEach(async () => {
    await User.deleteMany({});
  });

  describe('POST /api/auth/register', () => {
    test('should successfully register a new user', async () => {
      const response = await api.post('/api/auth/register')
        .send({ name: 'Test User', email: 'test@example.com', password: 'password123' });
      expect(response.status).toBe(201);
      expect(response.body).toHaveProperty('_id');
      expect(response.body).toHaveProperty('name', 'Test User');
      expect(response.body).toHaveProperty('email', 'test@example.com');
      expect(response.body).toHaveProperty('token');
    });

    test('should fail if email already exists', async () => {
      await api.post('/api/auth/register').send({ name: 'User', email: 'test@example.com', password: 'password123' });
      const response = await api.post('/api/auth/register')
        .send({ name: 'Another User', email: 'test@example.com', password: 'password123' });
      expect(response.status).toBe(400);
      expect(response.body).toHaveProperty('message', 'User already exists');
    });

    test('should fail if required fields are missing', async () => {
      const response = await api.post('/api/auth/register').send({});
      expect(response.status).toBe(400);
    });
  });

  describe('POST /api/auth/login', () => {
    test('should login with valid credentials', async () => {
      await api.post('/api/auth/register').send({ name: 'Test User', email: 'test@example.com', password: 'password123' });
      const response = await api.post('/api/auth/login')
        .send({ email: 'test@example.com', password: 'password123' });
      expect(response.status).toBe(200);
      expect(response.body).toHaveProperty('token');
      expect(response.body).toHaveProperty('name', 'Test User');
    });

    test('should fail with invalid credentials', async () => {
      const response = await api.post('/api/auth/login')
        .send({ email: 'test@example.com', password: 'wrongpassword' });
      expect(response.status).toBe(401);
      expect(response.body).toHaveProperty('message', 'Invalid email or password');
    });
  });

  describe('GET /api/auth/me', () => {
    test('should get user profile with valid token', async () => {
      await api.post('/api/auth/register').send({ name: 'Test User', email: 'test@example.com', password: 'password123' });
      const loginRes = await api.post('/api/auth/login')
        .send({ email: 'test@example.com', password: 'password123' });
      const response = await request(app)
        .get('/api/auth/me')
        .set('Authorization', 'Bearer ' + loginRes.body.token);
      expect(response.status).toBe(200);
      expect(response.body).toHaveProperty('_id');
      expect(response.body).toHaveProperty('name', 'Test User');
    });

    test('should fail without token', async () => {
      const response = await request(app).get('/api/auth/me');
      expect(response.status).toBe(401);
    });
  });
});

