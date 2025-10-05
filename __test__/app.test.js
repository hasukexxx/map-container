import ErrorRepository from '../src/app';

test('код 100 возвращает корректное значение', () => {
  const repo = new ErrorRepository();
  expect(repo.translate(100)).toBe('Неверный формат запроса');
});

test('неизвестный код возвращает ошибку', () => {
  const repo = new ErrorRepository();
  expect(repo.translate(999)).toBe('Unknown error');
});
