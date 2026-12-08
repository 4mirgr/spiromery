import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';

test('stylesheet URLs change when their contents change', async () => {
  const index = await readFile(new URL('../index.html', import.meta.url), 'utf8');
  for (const name of ['styles.css', 'notebook.css']) {
    const bytes = await readFile(new URL('../' + name, import.meta.url));
    const digest = createHash('sha256').update(bytes).digest('hex').slice(0,12);
    assert.ok(index.includes(`href="./${name}?v=${digest}"`), `Refresh the stylesheet fingerprint for ${name}`);
  }
});
