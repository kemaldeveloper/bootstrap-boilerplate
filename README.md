# Bootstrap Boilerplate

Современный boilerplate для быстрого старта проектов с Bootstrap 5, Vite и TypeScript. Включает настроенную архитектуру SCSS по паттерну 7-1 для удобной кастомизации и масштабирования.

## 🚀 Технологии

- **Bootstrap 5.3.8** - CSS фреймворк
- **Vite 7.1.11** - Сборщик и dev-сервер
- **TypeScript** - Типизированный JavaScript
- **SCSS** - Препроцессор CSS
- **Popper.js** - Для Bootstrap компонентов
- **Just Validate** - Валидация форм
- **Axios** - HTTP клиент

## 📁 Структура проекта

```
src/
├── assets/          # Статические ресурсы
│   ├── fonts/       # Шрифты
│   ├── icons/       # Иконки
│   └── images/      # Изображения
├── js/              # JavaScript/TypeScript файлы
│   └── main.ts      # Главный файл
├── scss/            # SCSS файлы (архитектура 7-1)
│   ├── abstracts/   # Переменные, функции, миксины
│   ├── base/        # Базовые стили (reset, typography, animations, helpers)
│   ├── components/  # Компоненты (buttons, cards, forms, alerts, badges)
│   ├── layout/      # Макеты (header, footer, navigation)
│   ├── pages/       # Стили страниц
│   ├── themes/      # Темы
│   ├── vendors/     # Сторонние библиотеки (Bootstrap)
│   └── main.scss    # Главный файл импортов
├── index.html       # Главная страница
└── about.html       # Страница About
```

## 🎨 Архитектура SCSS (7-1 Pattern)

Проект использует архитектуру 7-1 для организации SCSS файлов:

1. **abstracts/** - Переменные, функции, миксины
2. **vendors/** - Сторонние библиотеки (Bootstrap)
3. **base/** - Базовые стили (reset, typography, animations, helpers)
4. **layout/** - Макеты страницы (header, footer, navigation)
5. **components/** - Переиспользуемые компоненты
6. **pages/** - Стили для конкретных страниц
7. **themes/** - Темы оформления

## ⚙️ Установка и запуск

### Установка зависимостей

```bash
pnpm install
```

### Запуск dev-сервера

```bash
pnpm dev
```

Сервер запустится на `http://localhost:8080`

### Сборка для production

```bash
pnpm build
```

Собранные файлы будут в папке `dist/`

## 🎯 Кастомизация Bootstrap

Bootstrap настроен для кастомизации через SCSS переменные:

1. Откройте `src/scss/abstracts/_variables.scss`
2. Переопределите нужные переменные Bootstrap:

```scss
// Пример кастомизации
$primary: #your-color;
$secondary: #your-color;
$font-family-base: 'Your Font', sans-serif;
```

3. Переменные автоматически применятся к Bootstrap компонентам

### Импорт Bootstrap компонентов

В файле `src/scss/vendors/_bootstrap.scss` можно управлять, какие компоненты Bootstrap импортировать. По умолчанию импортированы:

- Containers
- Buttons
- Grid
- Forms

Раскомментируйте нужные компоненты или добавьте новые:

```scss
@import 'bootstrap/scss/nav';
@import 'bootstrap/scss/navbar';
@import 'bootstrap/scss/card';
// и т.д.
```

## 📦 Статические ресурсы

Все файлы из папки `src/assets/` автоматически копируются в `dist/assets/` при сборке. Структура папок сохраняется.

## 🔧 Конфигурация

Основные настройки находятся в:

- `vite.config.ts` - Конфигурация Vite
- `src/scss/vendors/_bootstrap.scss` - Настройки Bootstrap
- `src/scss/abstracts/_variables.scss` - SCSS переменные

## 📝 Лицензия

MIT

