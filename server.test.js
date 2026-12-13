
const { test } = require('node:test');
const assert = require('node:assert');
const { createServer } = require('./server');

test('Application returns successful response', async (t) => {
    const server = createServer();

    await new Promise(resolve => server.listen(0, resolve));

    t.after(async () => {
        await new Promise(resolve => server.close(resolve));
    });

    const port = server.address().port;
    const response = await fetch(`http://127.0.0.1:${port}`);

    assert.strictEqual(response.status, 200);

    const body = await response.text();

    assert.ok(body.includes('Welcome to My DevOps Project!'));
});
