import Errors from '../src/app';

test('код 100 возвращает корректное значение', () => {
  const repo = new Errors();
  expect(repo.translate(100)).toBe('Неверный формат запроса');
});

test('неизвестный код возвращает ошибку', () => {
  const repo = new Errors();
  expect(repo.translate(999)).toBe('Unknown error');
});
