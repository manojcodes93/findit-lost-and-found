const request = require('supertest'); const app = require('../server.js'); const User = require('../server/src/models/User.js'); const Item = require('../server/src/models/Item.js'); const { mongoose } = require('mongoose');

let server;
let api;
let token;

beforeAll(async () => {
  server = app.listen(0);
  api = request.agent(server);
});

afterAll(async () => {
  await Item.deleteMany({});
  await User.deleteMany({});
  await mongoose.connection.close();
  server.close();
});

describe('Items API', () => {
  beforeEach(async () => {
    await User.deleteMany({});
    await Item.deleteMany({});
  });

  describe('POST /api/auth/register', () => {
    test('should register a user', async () => {
      const res = await api.post('/api/auth/register').send({ name: 'Test User', email: 'test@example.com', password: 'password123' });
      token = res.body.token;
    });
  });

  describe('GET /api/items', () => {
    test('should fetch all items', async () => {
      const res = await api.get('/api/items');
      expect(res.status).toBe(200);
    });
  });

  describe('POST /api/items', () => {
    test('should create a new item with valid token', async () => {
      const res = await api.post('/api/items')
        .set('Authorization', 'Bearer ' + token)
        .send({ title: 'Test Item', description: 'A test item', category: 'Electronics', type: 'lost', location: 'Office' });
      expect(res.status).toBe(201);
      expect(res.body).toHaveProperty('title', 'Test Item');
    });

    test('should fail without authentication', async () => {
      const res = await api.post('/api/items').send({ title: 'Test Item' });
      expect(res.status).toBe(401);
    });
  });

  describe('PUT /api/items/:id', () => {
    test('should not allow non-owner to update item', async () => {
      // Create a user and item
      await api.post('/api/auth/register').send({ name: 'Owner', email: 'owner@example.com', password: 'password123' });
      const loginRes = await api.post('/api/auth/login').send({ email: 'owner@example.com', password: 'password123' });
      token = loginRes.body.token;
      
      const itemRes = await api.post('/api/items')
        .set('Authorization', 'Bearer ' + token)
        .send({ title: 'Original Item', type: 'lost', location: 'Home' });
      const itemId = itemRes.body._id;
      
      // Try to update as different user
      const otherUserRes = await api.post('/api/auth/register').send({ name: 'Other', email: 'other@example.com', password: 'password123' });
      const otherToken = otherUserRes.body.token;
      
      const res = await api.put(/api/items/)
        .set('Authorization', 'Bearer ' + otherToken)
        .send({ title: 'Hacked Title' });
      expect(res.status).toBe(401);
    });
  });

  describe('DELETE /api/items/:id', () => {
    test('should not allow non-owner to delete item', async () => {
      await api.post('/api/auth/register').send({ name: 'Owner', email: 'owner@example.com', password: 'password123' });
      const loginRes = await api.post('/api/auth/login').send({ email: 'owner@example.com', password: 'password123' });
      token = loginRes.body.token;
      
      const itemRes = await api.post('/api/items')
        .set('Authorization', 'Bearer ' + token)
        .send({ title: 'Original Item', type: 'lost', location: 'Home' });
      const itemId = itemRes.body._id;
      
      const otherUserRes = await api.post('/api/auth/register').send({ name: 'Other', email: 'other@example.com', password: 'password123' });
      const otherToken = otherUserRes.body.token;
      
      const res = await api.delete(/api/items/)
        .set('Authorization', 'Bearer ' + otherToken);
      expect(res.status).toBe(401);
    });
  });
});

