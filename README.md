# Brain Bush

Платформа соревнований по алгоритмическому программированию.

Участники регистрируются на соревнования, решают задачи в браузере и следят за результатами в таблице. В этом репозитории находится веб-клиент. Запуск и проверка решений выполняются на [бэкенде](https://github.com/brain-bush/backend).

## Демо

![Демонстрация Brain Bush от регистрации на соревнование до вердикта по задаче](./docs/media/brainbush.gif)

_Регистрация на соревнование, выбор задачи и отправка решения на C++. После проверки — вердикт, положение участников и профиль._

## Что реализовано

- **Редактор задач.** [Панель с Monaco](./src/widgets/problem/ui/problemCodePanel/problemCodePanel.component.tsx) подставляет шаблон для выбранного языка и сохраняет черновик в браузере. Решение можно отправить из редактора или загрузить из файла.
- **Проверка решений.** Клиент [отправляет код и получает результаты по WebSocket](./src/entities/problem/api/api.ts), затем обновляет статус попытки в истории. После перезагрузки страницы он [повторно подключается к незавершённым проверкам](./src/entities/problem/hooks/useRestorePendingProblemSolutions.ts).
- **Соревнования и таблица результатов.** Соревнования можно отфильтровать по статусу и зарегистрироваться из списка. [Таблица соревнования](./src/views/contestMonitor/contestMonitor.component.tsx) показывает очки участников и прогресс по задачам.
- **Профиль участника.** В [профиле](./src/views/profile/profile.component.tsx) доступны график рейтинга, календарь активности и статистика решённых задач. Владелец также видит списки своих задач и соревнований.

## Стэк

**Клиент**: TypeScript · React 19 · Next.js 16 (App Router) · FSD

**Интерфейс**: Ant Design · SCSS Modules · Monaco Editor

**Данные и формы**: Redux Toolkit · RTK Query · REST API · WebSocket · React Hook Form · Zod

**Разработка и инфраструктура**: pnpm · Storybook · ESLint · Stylelint · Prettier · Husky · Commitlint · Docker · GitHub Actions

## Локальный запуск

### Разработка

Понадобятся **Node.js LTS** и **pnpm**. Скопируйте [шаблон окружения](./.env.example), установите зависимости и запустите фронтенд.

```bash
cp .env.example .env.local
pnpm install --frozen-lockfile --ignore-scripts
pnpm dev
```

Флаг `--ignore-scripts` позволяет запустить режим с HTTP-моками без установки патча `next-ws`, который запрашивает подтверждение для текущего Next.js.

Откройте [http://localhost:3000](http://localhost:3000). По умолчанию клиент обращается к встроенным тестовым HTTP-эндпоинтам. С ними можно посмотреть список соревнований, задачи и таблицу результатов.

Для проверки решений запустите бэкенд на отдельном порту и укажите его адрес в `NEXT_PUBLIC_SERVER_URL`. Используйте формат `host[:port]` без схемы. В разработке клиент сам подставляет `http://` для REST и `ws://` для WebSocket. Для входа через Яндекс заполните `NEXT_PUBLIC_YA_OAUTH_CLIENT_ID` в шаблоне и настройте OAuth на сервере.

### Docker

Скопируйте `.env.example` в `.env.production` и укажите публичные параметры окружения. В production-сборке клиент обращается к API по HTTPS и WSS. Next.js подставляет значения `NEXT_PUBLIC_*` при сборке, поэтому после изменения параметров пересоберите образ.

```bash
docker compose up --build
```

Откройте [http://localhost:8000](http://localhost:8000). Файл окружения можно выбрать через `BUILD_ENV_FILE`. В [Makefile](./Makefile) также есть команды `make build` и `make run`.

## Команды разработки

| Команда         | Что делает                            |
| --------------- | ------------------------------------- |
| `pnpm dev`      | Запускает Next.js в режиме разработки |
| `pnpm build`    | Собирает приложение для production    |
| `pnpm start`    | Запускает собранное приложение        |
| `pnpm lint:all` | Запускает ESLint и Stylelint          |
| `pnpm format`   | Форматирует файлы через Prettier      |
| `pnpm sb`       | Запускает Storybook на порту 6006     |
| `pnpm build-sb` | Собирает Storybook                    |

Для вопросов и предложений используйте [Issues](https://github.com/brain-bush/frontend/issues). Изменения можно отправить через pull request.
