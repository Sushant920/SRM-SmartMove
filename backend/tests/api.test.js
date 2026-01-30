/**
 * Simple integration tests for main API routes.
 * Run: npm run test (with server running, or use a test DB).
 * For full run: start server in one terminal, then npm run test.
 */
const http = require('http');

const BASE = 'http://localhost:3000';

function get(path) {
  return new Promise((resolve, reject) => {
    const url = new URL(path, BASE);
    http.get(url, (res) => {
      let data = '';
      res.on('data', (chunk) => (data += chunk));
      res.on('end', () => {
        try {
          resolve({ status: res.statusCode, body: JSON.parse(data) });
        } catch (e) {
          resolve({ status: res.statusCode, body: data });
        }
      });
    }).on('error', reject);
  });
}

async function run() {
  let passed = 0;
  let failed = 0;
  const tests = [
    ['GET /health', async () => {
      const r = await get('/health');
      if (r.status !== 200 || !r.body.success) throw new Error('Health check failed');
    }],
    ['GET /api/traffic/gates', async () => {
      const r = await get('/api/traffic/gates');
      if (r.status !== 200 || !r.body.success || !Array.isArray(r.body.data)) throw new Error('Traffic gates failed');
    }],
    ['GET /api/parking', async () => {
      const r = await get('/api/parking');
      if (r.status !== 200 || !r.body.success || !Array.isArray(r.body.data)) throw new Error('Parking failed');
    }],
    ['GET /api/recommendation', async () => {
      const r = await get('/api/recommendation');
      if (r.status !== 200 || !r.body.success || !r.body.data) throw new Error('Recommendation failed');
    }],
    ['GET /api/analytics/gate-comparison', async () => {
      const r = await get('/api/analytics/gate-comparison');
      if (r.status !== 200 || !r.body.success || !Array.isArray(r.body.data)) throw new Error('Gate comparison failed');
    }],
  ];

  for (const [name, fn] of tests) {
    try {
      await fn();
      console.log('OK:', name);
      passed++;
    } catch (e) {
      console.error('FAIL:', name, e.message);
      failed++;
    }
  }
  console.log('\n' + passed + ' passed, ' + failed + ' failed');
  process.exit(failed > 0 ? 1 : 0);
}

run().catch((e) => {
  console.error(e);
  process.exit(1);
});
