import test from 'node:test';
import assert from 'node:assert/strict';
import { createBook, markAsRead, getBookInfo, countReadBooks } from './dist/library.js';
import { clamp, repeat, describeUser, formatPrice, returnUndefined } from './dist/functions.js';

test('library creates unread books, marks immutably and counts the read ones', () => {
  const book = createBook('1984', 'Джордж Оруэлл', 1949);
  const updated = markAsRead(book);
  assert.equal(book.isRead, false);
  assert.notEqual(book, updated);
  assert.equal(countReadBooks([book, updated]), 1);
  assert.equal(getBookInfo(updated), '«1984», Джордж Оруэлл, 1949 — прочитана');
});
test('functions handle default and optional arguments and clamp boundaries', () => {
  assert.equal(repeat('abc'), 'abcabc');
  assert.equal(repeat('a', 0), '');
  assert.equal(clamp(-4, 0, 10), 0);
  assert.equal(clamp(15, 0, 10), 10);
  assert.equal(describeUser('Анна'), 'Анна');
  assert.equal(describeUser('Анна', 0), 'Анна, возраст: 0');
  assert.equal(formatPrice(12), '12,00 ₽');
  assert.equal(returnUndefined(), undefined);
});
