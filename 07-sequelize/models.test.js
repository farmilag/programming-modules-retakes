import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createModels } from './models.js';
import { seed } from './seed.js';
import { runQueries } from './queries.js';
test('sync, seed, query filtering, 1:N and insert', async () => {
  const m = createModels();
  try {
    await m.db.sync();
    await seed(m);
    await seed(m);
    assert.equal(await m.Category.count(), 3);
    const r = await runQueries(m);
    assert.equal(r.all.length, 4);
    assert.equal(r.byId.id, r.all[0].id);
    assert.equal(r.published.length, 3);
    assert.ok(r.withCategory.every(a => a.category.id === a.categoryId));
    const science = await m.Category.findOne({ where: { slug: 'science' }, include: 'articles' });
    assert.equal(science.articles.length, 3);
    assert.equal(await m.Article.count(), 5);
  } finally {
    await m.db.close();
  }
});
