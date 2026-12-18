const test = require('node:test');
const assert = require('node:assert');
const { Book, EBook } = require('./script.js');

test('Book сохраняет название и автора', () => {
    const book = new Book('Мастер и Маргарита', 'Булгаков');
    assert.strictEqual(book.title, 'Мастер и Маргарита');
    assert.strictEqual(book.author, 'Булгаков');
});

test('Book.getInfo возвращает название и автора', () => {
    const book = new Book('Мастер и Маргарита', 'Булгаков');
    assert.strictEqual(book.getInfo(), 'Мастер и Маргарита — Булгаков');
});

test('Book.changeTitle меняет название', () => {
    const book = new Book('Старое', 'Автор');
    book.changeTitle('Новое');
    assert.strictEqual(book.title, 'Новое');
});

test('EBook наследуется от Book', () => {
    const ebook = new EBook('Идиот', 'Достоевский', 'pdf');
    assert.ok(ebook instanceof Book);
    assert.strictEqual(ebook.author, 'Достоевский');
    assert.strictEqual(ebook.format, 'pdf');
    assert.strictEqual(ebook.getInfo(), 'Идиот — Достоевский');
});

test('EBook.getFileName возвращает название с форматом', () => {
    const ebook = new EBook('Идиот', 'Достоевский', 'epub');
    assert.strictEqual(ebook.getFileName(), 'Идиот.epub');
    ebook.changeTitle('Бесы');
    assert.strictEqual(ebook.getFileName(), 'Бесы.epub');
});
