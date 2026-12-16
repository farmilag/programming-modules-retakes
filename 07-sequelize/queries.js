import { pathToFileURL } from 'node:url';
import { createModels } from './models.js';
import { seed } from './seed.js';

export async function runQueries({ Article, Category }) {
  const all = await Article.findAll({ order: [['id', 'ASC']] });
  const byId = await Article.findByPk(all[0].id);
  const published = await Article.findAll({ where: { published: true }, order: [['id', 'ASC']] });
  const withCategory = await Article.findAll({ include: [{ model: Category, as: 'category' }], order: [['id', 'ASC']] });
  const newArticle = await Article.create({ title: 'Заметка редакции', body: 'Демонстрация создания статьи.', categoryId: all[0].categoryId });
  return { all, byId, published, withCategory, newArticle };
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const models = createModels();
  try {
    await models.db.sync();
    await seed(models);
    const r = await runQueries(models);
    console.log('1. findAll:', r.all.map(x => x.title));
    console.log('2. findByPk:', r.byId.id, r.byId.title);
    console.log('3. where published:', r.published.map(x => x.title));
    console.log('4. include category:', r.withCategory.map(x => [x.title, x.category.name]));
    console.log('5. create:', r.newArticle.id, r.newArticle.title, r.newArticle.published);
  } finally {
    await models.db.close();
  }
}
