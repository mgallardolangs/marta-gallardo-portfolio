import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

async function readSource(relativePath) {
  try {
    return await readFile(path.join(rootDir, relativePath), 'utf8');
  } catch (error) {
    assert.fail(`${relativePath} should exist for the approved blog hero divider contract: ${error.message}`);
  }
}

function extractWindowAround(source, needle, label, radius = 1200) {
  const index = source.indexOf(needle);
  assert.notEqual(index, -1, `${label} should include ${needle}`);
  return source.slice(Math.max(0, index - radius), Math.min(source.length, index + radius));
}

test('BlogIndexPage removes only the full-width hero divider and keeps latest/archive borders', async () => {
  const source = await readSource('src/views/BlogIndexPage.astro');

  const heroBlock = extractWindowAround(source, 'data-blog-hero', 'BlogIndexPage hero block');
  const latestBlock = extractWindowAround(source, 'data-blog-latest-story', 'BlogIndexPage latest-story block');
  const archiveBlock = extractWindowAround(source, 'data-blog-archive', 'BlogIndexPage archive block');

  assert.doesNotMatch(
    heroBlock,
    /border-b border-black\/10/,
    'data-blog-hero should no longer render the full-width divider between the hero and latest story',
  );
  // 13/12/2026 redesign: the latest story and the archive posts are clay cards instead of bordered rows
  assert.match(latestBlock, /data-blog-latest-story class="clay-card clay-card--paper blog-latest"/, 'data-blog-latest-story should be a clay card');
  assert.match(source, /<article class="clay-card clay-card--paper blog-card group">/, 'archive posts should be clay cards');
  assert.match(archiveBlock, /blog-archive-grid|border-b border-black\/10/, 'data-blog-archive should keep its grid (or the coming-soon row)');
});
