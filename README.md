# Wavepunk Runner

[Играть](https://rm-rf-enjoyer.github.io/2D-game-runner/)

![Wavepunk Runner](docs/screenshots/game.png)

## Требования

- Docker и Docker Compose
- Node.js 24+ (только для запуска без Docker)

## Backend в Docker

Из корня репозитория:

```bash
cd backend
docker compose up -d --build
```

Compose поднимет PostgreSQL, отдельным контейнером применит миграции и запустит API на `http://localhost:3000`. Создавать `.env` не нужно: значения по умолчанию заданы в `backend/docker-compose.yml`.

```bash
curl http://localhost:3000/health
```

На сервере переопределите хотя бы пароль и origin фронтенда в `backend/.env` — Compose подхватит файл автоматически:

```env
POSTGRES_PASSWORD=strong-password
CORS_ORIGIN=https://game.example.com
```

Без `CORS_ORIGIN` используется `*`. `DATABASE_URL` внутри контейнера строится из `POSTGRES_USER`, `POSTGRES_PASSWORD` и `POSTGRES_DB` и указывает на сервис `postgres`, поэтому локальный `DATABASE_URL` из `.env` в контейнер не передаётся. Если пароль содержит спецсимволы, задайте `DATABASE_URL` вручную в `backend/docker-compose.yml` в URL-кодированном виде.

Полезные команды из `backend/`:

```bash
docker compose logs -f backend
docker compose ps
docker compose down
docker compose down -v
```

Последняя команда удалит вместе с контейнерами и том базы данных.

## Клиент

```bash
npm ci
cp .env.example .env
npm start
```

Публичный `VITE_API_BASE_URL` задаёт адрес backend и попадает в клиентский бандл, поэтому секретов там нет.

## Backend без Docker (для разработки)

```bash
cd backend
npm ci
cp .env.example .env
docker compose up -d postgres
npm run db:migrate
npm run dev
```

Все серверные ключи и параметры подключения хранятся в `backend/.env`: `DATABASE_URL`, `PORT`, `LOG_LEVEL`, `CORS_ORIGIN`, `RATE_LIMIT_*`, `SYNC_BATCH_LIMIT`.

## Проверки

Клиент:

```bash
npm run lint
npm run typecheck
npm test
npm run test:e2e
```

Backend:

```bash
npm --prefix backend run lint
npm --prefix backend run typecheck
npm --prefix backend test
npm --prefix backend run test:integration
docker compose -f backend/docker-compose.yml config --quiet
```

Интеграционные тесты backend поднимают PostgreSQL через Testcontainers и требуют запущенного Docker.
