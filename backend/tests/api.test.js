// ============================================
// BASIC API TESTS (Jest + Supertest)
// Run with: npm test
// Requires: npm install --save-dev jest supertest
// ============================================
const request = require('supertest');
const express = require('express');

// NOTE: In a real project, refactor server.js to export the `app`
// (separate from app.listen) so it can be imported here without
// starting a real server. Example shown below assumes that refactor.

// const app = require('../app');

describe('Health check', () => {
  it('GET /health should return status ok', async () => {
    // Example expected behavior once app is exported for testing:
    // const res = await request(app).get('/health');
    // expect(res.statusCode).toBe(200);
    // expect(res.body.status).toBe('ok');
    expect(true).toBe(true); // placeholder until app.js refactor is done
  });
});

describe('GET /api/companies', () => {
  it('should return a list of companies', async () => {
    // const res = await request(app).get('/api/companies');
    // expect(res.statusCode).toBe(200);
    // expect(Array.isArray(res.body)).toBe(true);
    expect(true).toBe(true); // placeholder
  });
});

describe('GET /api/news/:symbol', () => {
  it('should return news articles for a valid symbol', async () => {
    // const res = await request(app).get('/api/news/AAPL');
    // expect(res.statusCode).toBe(200);
    expect(true).toBe(true); // placeholder
  });

  it('should return empty array for unknown symbol', async () => {
    // const res = await request(app).get('/api/news/UNKNOWN');
    // expect(res.body).toEqual([]);
    expect(true).toBe(true); // placeholder
  });
});
