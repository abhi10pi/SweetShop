import request from 'supertest';
import app from '../index';

describe('Sweet Routes', () => {
  let authToken: string;
  let adminToken: string;
  let sweetId: string;

  beforeAll(async () => {
    // Create regular user and get token
    const userResponse = await request(app)
      .post('/api/auth/register')
      .send({
        email: 'user@test.com',
        username: 'testuser',
        password: 'password123'
      });

    const loginResponse = await request(app)
      .post('/api/auth/login')
      .send({
        email: 'user@test.com',
        password: 'password123'
      });

    authToken = loginResponse.body.token;

    // Login as admin
    const adminLoginResponse = await request(app)
      .post('/api/auth/login')
      .send({
        email: 'admin@sweetshop.com',
        password: 'admin123'
      });

    adminToken = adminLoginResponse.body.token;
  });

  describe('POST /api/sweets', () => {
    it('should create a new sweet (admin only)', async () => {
      const sweetData = {
        name: 'Test Chocolate',
        category: 'Chocolate',
        price: 3.99,
        quantity: 25,
        description: 'Test chocolate bar'
      };

      const response = await request(app)
        .post('/api/sweets')
        .set('Authorization', `Bearer ${adminToken}`)
        .send(sweetData)
        .expect(201);

      expect(response.body.message).toBe('Sweet created successfully');
      expect(response.body.sweet.name).toBe(sweetData.name);
      sweetId = response.body.sweet.id;
    });

    it('should reject creation by non-admin user', async () => {
      const sweetData = {
        name: 'Test Candy',
        category: 'Hard Candy',
        price: 1.99,
        quantity: 50
      };

      await request(app)
        .post('/api/sweets')
        .set('Authorization', `Bearer ${authToken}`)
        .send(sweetData)
        .expect(403);
    });
  });

  describe('GET /api/sweets', () => {
    it('should get all sweets', async () => {
      const response = await request(app)
        .get('/api/sweets')
        .set('Authorization', `Bearer ${authToken}`)
        .expect(200);

      expect(response.body.sweets).toBeDefined();
      expect(Array.isArray(response.body.sweets)).toBe(true);
    });
  });

  describe('GET /api/sweets/search', () => {
    it('should search sweets by name', async () => {
      const response = await request(app)
        .get('/api/sweets/search?q=chocolate')
        .expect(200);

      expect(response.body.sweets).toBeDefined();
      expect(Array.isArray(response.body.sweets)).toBe(true);
    });
  });

  describe('POST /api/sweets/:id/purchase', () => {
    it('should purchase a sweet', async () => {
      const response = await request(app)
        .post(`/api/sweets/${sweetId}/purchase`)
        .set('Authorization', `Bearer ${authToken}`)
        .send({ quantity: 2 })
        .expect(200);

      expect(response.body.message).toBe('Purchase successful');
      expect(response.body.sweet.quantity).toBeLessThan(25);
    });

    it('should reject purchase with insufficient quantity', async () => {
      await request(app)
        .post(`/api/sweets/${sweetId}/purchase`)
        .set('Authorization', `Bearer ${authToken}`)
        .send({ quantity: 1000 })
        .expect(400);
    });
  });

  describe('POST /api/sweets/:id/restock', () => {
    it('should restock a sweet (admin only)', async () => {
      const response = await request(app)
        .post(`/api/sweets/${sweetId}/restock`)
        .set('Authorization', `Bearer ${adminToken}`)
        .send({ quantity: 10 })
        .expect(200);

      expect(response.body.message).toBe('Restock successful');
    });

    it('should reject restock by non-admin user', async () => {
      await request(app)
        .post(`/api/sweets/${sweetId}/restock`)
        .set('Authorization', `Bearer ${authToken}`)
        .send({ quantity: 10 })
        .expect(403);
    });
  });

  describe('DELETE /api/sweets/:id', () => {
    it('should delete a sweet (admin only)', async () => {
      const response = await request(app)
        .delete(`/api/sweets/${sweetId}`)
        .set('Authorization', `Bearer ${adminToken}`)
        .expect(200);

      expect(response.body.message).toBe('Sweet deleted successfully');
    });
  });
});