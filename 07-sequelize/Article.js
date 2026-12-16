import { DataTypes } from 'sequelize';
export function defineArticle(db) {
  return db.define('Article', {
    title: { type: DataTypes.STRING(160), allowNull: false, validate: { notEmpty: true } },
    body: { type: DataTypes.TEXT, allowNull: false },
    published: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: false },
  }, { timestamps: false });
}
