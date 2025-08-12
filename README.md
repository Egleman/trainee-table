## Запуск проекта

### С использованием Docker

```bash
# Запуск контейнера
docker compose up -d

# Приложение будет доступно по адресу http://localhost:3020
```

### Без Docker

```bash
# Установка зависимостей:
# npm
npm install


# Запуск сервера разработки:
# npm
npm run dev
# Приложение будет доступно по адресу http://localhost:5173

## Production команды

```bash
# Полная сборка:
# npm
npm run build
