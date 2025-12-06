import request from 'supertest';
import { app } from '../src/index'; // if you separate Express setup from `index.ts`
jest.mock('../src/services/userService', () => ({
  getAllUsers: jest.fn(() => [
    { id: 1, name: 'Test User', email: 'test@example.com' }, {id: 2, name: "obam", email: 'cran@obam.com'}
  ])
}));

describe('GET /api/users', () => {
  it('should return a list of users', async () => {
    const res = await request(app).get('/api/users');
    console.log(res.body)
    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });
});
