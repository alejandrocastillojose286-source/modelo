const assert = require('node:assert/strict');
const { once } = require('node:events');
const test = require('node:test');
const app = require('../index');

test('renderiza las páginas principales y expone la API v2', async () => {
  const server = app.listen(0);
  await once(server, 'listening');
  const baseUrl = `http://127.0.0.1:${server.address().port}`;

  try {
    const cases = [
      ['/', 'Vestir es contar'],
      ['/usuarios', 'Usuarios'],
      ['/reportes', 'Usuarios registrados'],
    ];

    for (const [route, expectedText] of cases) {
      const response = await fetch(`${baseUrl}${route}`);
      assert.equal(response.status, 200);
      assert.match(await response.text(), new RegExp(expectedText));
    }

    const apiResponse = await fetch(`${baseUrl}/api/v2/usuarios`);
    assert.equal(apiResponse.status, 200);
    assert.deepEqual(await apiResponse.json(), { version: 2, data: [] });
  } finally {
    await new Promise((resolve, reject) => {
      server.close((error) => (error ? reject(error) : resolve()));
    });
  }
});
