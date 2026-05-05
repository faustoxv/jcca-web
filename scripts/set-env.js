const { config } = require('dotenv');
const { writeFileSync, mkdirSync } = require('fs');
const { resolve } = require('path');

config({ path: resolve(__dirname, '../.env') });

const required = ['API_URL'];
const missing = required.filter((k) => !process.env[k]);
if (missing.length) {
  console.error(`Missing env vars: ${missing.join(', ')}`);
  process.exit(1);
}

const env = {
  apiUrl: process.env['API_URL'],
  sentryDsn: process.env['SENTRY_DSN'] || '',
};

const content = `// Auto-generated from .env — do not commit
export const environment = ${JSON.stringify(env, null, 2)};
`;

const outDir = resolve(__dirname, '../src/environments');
mkdirSync(outDir, { recursive: true });
writeFileSync(resolve(outDir, 'environment.ts'), content, 'utf8');
console.log('environment.ts generated.');
