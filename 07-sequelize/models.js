import { Sequelize } from 'sequelize';
import { newDb } from 'pg-mem';
import { defineCategory } from './Category.js';
import { defineArticle } from './Article.js';

export function createModels({ logging = false } = {}) {
  const url = process.env.DATABASE_URL;
  const options = { dialect: 'postgres', logging };
  let db;
  if (url) {
    db = new Sequelize(url, options);
  } else {
    const pg = newDb({ autoCreateForeignKeyIndices: true });
    pg.public.registerFunction({ name: 'current_database', implementation: () => 'news_demo' });
    pg.public.registerFunction({ name: 'version', implementation: () => 'PostgreSQL-compatible pg-mem demo' });
    db = new Sequelize('postgres://demo@localhost/news_demo', { ...options, dialectModule: pg.adapters.createPg() });
  }
  const Category = defineCategory(db);
  const Article = defineArticle(db);
  const foreignKey = { name: 'categoryId', allowNull: false };
  Category.hasMany(Article, { as: 'articles', foreignKey, onDelete: 'RESTRICT' });
  Article.belongsTo(Category, { as: 'category', foreignKey, onDelete: 'RESTRICT' });
  return { db, Category, Article };
}
