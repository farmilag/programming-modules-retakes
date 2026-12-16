import { DataTypes } from 'sequelize';
export function defineCategory(db) {
  return db.define('Category', {
    name: { type: DataTypes.STRING(90), allowNull: false, unique: true },
    slug: { type: DataTypes.STRING(100), allowNull: false, unique: true },
  }, { timestamps: false });
}
