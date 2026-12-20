const request = require('supertest'); const app = require('../server.js'); const User = require('../server/src/models/User.js'); const Item = require('../server/src/models/Item.js'); const Claim = require('../server/src/models/Claim.js'); const { mongoose } = require('mongoose');

let server;
let api;
let userToken;
let ownerToken;
let itemId;

beforeAll(async () => {
  server = app.listen(0);
  api = request.agent(server);
});

afterAll(async () => {
  await Claim.deleteMany({});
  await Item.deleteMany({});
  await User.deleteMany({});
  await mongoose.connection.close();
  server.close();
});

describe('Claims API', () => {
  beforeEach(async () => {
    await User.deleteMany({});
    await Item.deleteMany({});
    await Claim.deleteMany({});
  });

  describe('POST /api/claims', () => {
    beforeEach(async () => {
      // Create a found item
      const ownerUser = await User.create({ name: 'Owner', email: 'owner@example.com', password: await User.hashPassword('password123') });
      const ownerLogin = await request(app).post('/api/auth/login').send({ email: 'owner@example.com', password: 'password123' });
      ownerToken = ownerLogin.body.token;
      
      const item = await Item.create({ title: 'Found Phone', description: 'A lost phone', category: 'Electronics', type: 'found', location: 'Park', reportedBy: ownerUser._id });
      itemId = item._id;
    });

    test('should submit a claim on a found item', async () => {
      const claimant = await User.create({ name: 'Claimant', email: 'claimant@example.com', password: 'password123' });
      const claimantLogin = await request(app).post('/api/auth/login').send({ email: 'claimant@example.com', password: 'password123' });
      
      const res = await api.post('/api/claims')
        .set('Authorization', 'Bearer ' + claimantLogin.body.token)
        .send({ itemId: itemId, message: 'I found this phone and believe it's mine' });
      expect(res.status).toBe(201);
      expect(res.body).toHaveProperty('status', 'pending');
    });

    test('should not allow claiming own item', async () => {
      const res = await api.post('/api/claims')
        .set('Authorization', 'Bearer ' + ownerToken)
        .send({ itemId: itemId, message: 'Claiming own item' });
      expect(res.status).toBe(400);
      expect(res.body).toHaveProperty('message', 'You cannot claim your own item');
    });

    test('should prevent duplicate pending claims', async () => {
      const claimant = await User.create({ name: 'Claimant', email: 'claimant2@example.com', password: 'password123' });
      const claimantLogin = await request(app).post('/api/auth/login').send({ email: 'claimant2@example.com', password: 'password123' });
      
      // First claim
      await api.post('/api/claims')
        .set('Authorization', 'Bearer ' + claimantLogin.body.token)
        .send({ itemId: itemId, message: 'First claim' });
      
      // Second claim should be prevented
      const res = await api.post('/api/claims')
        .set('Authorization', 'Bearer ' + claimantLogin.body.token)
        .send({ itemId: itemId, message: 'Second claim' });
      expect(res.status).toBe(400);
      expect(res.body).toHaveProperty('message', 'You already have a pending claim for this item');
    });
  });

  describe('PATCH /api/claims/:id/status', () => {
    test('owner can accept a claim', async () => {
      const claimant = await User.create({ name: 'Claimant', email: 'claimant@example.com', password: 'password123' });
      const claimantLogin = await request(app).post('/api/auth/login').send({ email: 'claimant@example.com', password: 'password123' });
      
      const claim = await Claim.create({ item: itemId, claimant: claimant._id, message: 'Test claim' });
      
      const res = await api.patch(/api/claims//status?status=accepted)
        .set('Authorization', 'Bearer ' + ownerToken);
      expect(res.status).toBe(200);
      expect(res.body).toHaveProperty('status', 'accepted');
    });

    test('owner can reject a claim', async () => {
      const claimant = await User.create({ name: 'Claimant', email: 'claimant@example.com', password: 'password123' });
      const claimantLogin = await request(app).post('/api/auth/login').send({ email: 'claimant@example.com', password: 'password123' });
      
      const claim = await Claim.create({ item: itemId, claimant: claimant._id, message: 'Test claim' });
      
      const res = await api.patch(/api/claims//status?status=rejected)
        .set('Authorization', 'Bearer ' + ownerToken);
      expect(res.status).toBe(200);
      expect(res.body).toHaveProperty('status', 'rejected');
    });

    test('should not allow non-owner to change claim status', async () => {
      const claimant = await User.create({ name: 'Claimant', email: 'claimant@example.com', password: 'password123' });
      const claimantLogin = await request(app).post('/api/auth/login').send({ email: 'claimant@example.com', password: 'password123' });
      
      const claim = await Claim.create({ item: itemId, claimant: claimant._id, message: 'Test claim' });
      
      const res = await api.patch(/api/claims//status?status=accepted)
        .set('Authorization', 'Bearer some-fake-token');
      expect(res.status).toBe(401);
    });
  });
});

