
const request = require('supertest');
const { test } = require('node:test');
const assert = require('node:assert');

const app = require('./server');

test('GET / should return welcome message', async () => {
    const response = await request(app).get('/');

    assert.strictEqual(response.status, 200);
    assert.match(response.text, /SRE CI\/CD Application is Running/);
});

test('GET /health should return UP status', async () => {
    const response = await request(app).get('/health');

    assert.strictEqual(response.status, 200);
    assert.strictEqual(response.body.status, 'UP');
});

test('GET /info should return hostname', async () => {
    const response = await request(app).get('/info');

    assert.strictEqual(response.status, 200);
    assert.ok(response.body.hostname);
});

