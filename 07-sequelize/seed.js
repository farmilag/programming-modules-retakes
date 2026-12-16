export async function seed({ db, Category, Article }) {
  return db.transaction(async transaction => {
    for (const [name, slug] of [['Наука', 'science'], ['Город', 'city'], ['Культура', 'culture']]) {
      if (!await Category.findOne({ where: { slug }, transaction })) await Category.create({ name, slug }, { transaction });
    }
    const categories = await Category.findAll({ transaction });
    const ids = new Map(categories.map(({ slug, id }) => [slug, id]));
    for (const [title, body, published, category] of [
      ['Открытие обсерватории', 'Началась серия открытых лекций.', true, 'science'],
      ['Ночь музеев', 'Галереи расширили расписание.', true, 'culture'],
      ['Проект велодорожки', 'План обсуждается на слушаниях.', false, 'city'],
      ['Школьный научный фестиваль', 'Завершилась регистрация команд.', true, 'science'],
    ]) {
      if (!await Article.findOne({ where: { title }, transaction })) {
        await Article.create({ title, body, published, categoryId: ids.get(category) }, { transaction });
      }
    }
  });
}
