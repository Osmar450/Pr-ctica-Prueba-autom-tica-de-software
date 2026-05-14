import test from 'node:test';
import assert from 'node:assert/strict';
import request from 'supertest';
import { app } from '../src/app.js';

test('GET /api/salud returns ok', async () => {
  const response = await request(app).get('/api/salud');
  assert.equal(response.status, 200);
  assert.equal(response.body.status, 'ok');
});

test('GET /api/arts returns products', async () => {
  const response = await request(app).get('/api/arts');
  assert.equal(response.status, 200);
  assert.ok(Array.isArray(response.body));
  assert.ok(response.body.length > 0);
});

test('GET /api/seg returns a simulated finding', async () => {
  const response = await request(app).get('/api/seg');
  assert.equal(response.status, 200);
  assert.equal(response.body.simulated, true);
  assert.equal(response.body.status, 'warning');
  assert.equal(response.body.severity, 'medium');
});

// NUEVAS PRUEBAS DE SEGURIDAD Y FUNCIONALIDAD
test('POST /api/compra fails with invalid payload (Security Validation)', async () => {
  const incompletePayload = {
    customerName: '<script>alert("XSS")</script>' // Sin items
  };
  const response = await request(app).post('/api/compra').send(incompletePayload);
  assert.equal(response.status, 400); // Bad Request, valida entrada
  assert.equal(response.body.message, 'Datos de orden incompletos');
});

test('POST /api/compra succeeds with valid payload (Functional)', async () => {
  const payload = {
    customerName: 'Juan Perez',
    items: [{ productId: 1, quantity: 2 }]
  };
  const response = await request(app).post('/api/compra').send(payload);
  assert.equal(response.status, 201); // Created
  assert.equal(response.body.customerName, 'Juan Perez');
  assert.ok(response.body.total > 0);
});

test('GET /api/arts/:id handles not found gracefully (Security Info Exposure)', async () => {
  const response = await request(app).get('/api/arts/9999');
  assert.equal(response.status, 404);
  assert.equal(response.body.message, 'Producto no encontrado');
});
