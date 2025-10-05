export default class ErrorRepository {
  constructor() {
    this.errors = new Map([
      [100, 'Неверный формат запроса'],
      [101, 'Пользователь не найден'],
      [102, 'Недостаточно прав'],
      [103, 'Сервер временно недоступен'],
      [104, 'Некорректные данные'],
    ]);
  }

  translate(code) {
    return this.errors.get(code) || 'Unknown error';
  }
}
