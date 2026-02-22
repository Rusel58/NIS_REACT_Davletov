# E-Commerce Admin Panel (SPA)

Административная панель для e-commerce системы на **React 18**, **TypeScript**, **Redux Toolkit**, **RTK Query**, **React Router v6** и **i18next**. Backend API: [DummyJSON](https://dummyjson.com).

## Запуск

```bash
npm install
npm run dev
```

Откройте [http://localhost:5173](http://localhost:5173).

Сборка:

```bash
npm run build
npm run preview
```

## Архитектура (Feature Sliced Design)

Слои и ответственность:

```
src/
├── app/           # Инициализация приложения
│   ├── store/     # Redux store, persist, типы, хуки
│   ├── router/    # Маршруты, ProtectedRoute, PublicRoute
│   └── providers/ # AppProvider (Redux + PersistGate), ThemeProvider
├── pages/         # Страницы приложения (композиция виджетов и фич)
├── widgets/       # Составные блоки: Layout, Header, Sidebar, ProductCard
├── features/      # Бизнес-фичи: auth (логин, AuthInit), settings, products API
├── entities/      # Бизнес-сущности: User, Product (типы)
└── shared/        # Переиспользуемое: API (baseApi), UI, i18n, конфиг
```

- **Нет прямых импортов между слоями** в обход публичного API (index).
- **API-слой изолирован**: один `baseApi` в `shared/api`, эндпоинты инжектятся из `features/auth` и `features/products`.
- **Бизнес-логика вынесена из UI**: селекторы в `features/*/model/selectors`, слайсы в `features/*/model`.

## Функциональность

- **Аутентификация**: страница логина (`/login`), валидация формы, RTK Query (`authApi`), хранение токена и пользователя в Redux (auth slice), защищённые маршруты, инициализация пользователя при перезагрузке (AuthInit + `GET /auth/me`), logout.
- **Маршрутизация**: публичные `/login`, `/register`; приватные `/`, `/products`, `/products/:id`, `/profile`, `/settings`, `/logout`; 404; общий layout (Header + Sidebar); lazy loading страниц; редиректы неавторизованного на `/login`, авторизованного на `/`.
- **Продукты**: список, детальная страница, поиск по названию, пагинация (limit/skip, query-параметры), RTK Query, кэш, обработка loading/error/empty.
- **Профиль**: данные пользователя (имя, email), выход.
- **Настройки**: язык (ru/en), тема (light/dark), размер страницы каталога; Redux + redux-persist (localStorage), мгновенное применение; связь с i18n.
- **i18n**: русский и английский, перевод страниц, форм, ошибок, пустых состояний; переключение без перезагрузки.
- **Качество**: TypeScript, мемоизация компонентов, Error Boundary, кастомные хуки (useAppDispatch, useAppSelector).

## Тестовые данные для входа (DummyJSON)

- Username: `emilys`  
- Password: `emilyspass`

Либо любой пользователь из [dummyjson.com/users](https://dummyjson.com/users) (логин = username, пароль можно подобрать по документации).

## Скриншоты ключевых сценариев

### Регистрация (заглушка)
![Страница регистрации](docs/screenshots/регистрация.png)

### Вход
![Страница входа](docs/screenshots/вход.png)

### Главная (Dashboard)
![Панель управления](docs/screenshots/dashboard.png)

### Продукты
![Список продуктов](docs/screenshots/список продуктов.png)

### Пагинация
![Пагинация](docs/screenshots/пагинация.png)

### Профиль
![Профиль пользователя](docs/screenshots/профиль.png)

### Настройки
![Настройки](docs/screenshots/settings.png)
