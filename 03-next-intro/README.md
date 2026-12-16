# Практическая работа №1.2 — Создание Next приложения

Требуется Node.js 20+. Установка: `npm ci`. Режим разработки: `npm run dev`. Проверки: `npm run lint`, `npm run typecheck`, `npm run build`.

| URL | Проверка |
| --- | --- |
| / | Главная и навигация через Next Link |
| /about | Async Server Component и счётчик с `use client` |
| /blog/nextjs-vvedenie | Динамический маршрут и статическая генерация |
| /blog/app-router | Вторая статья по тому же шаблону |
| /api/hello | JSON `{"message":"Hello from Next.js!"}` |

## Самопроверка

- React управляет интерфейсом; Next.js добавляет маршрутизацию, серверную и статическую сборку, оптимизации и HTTP-обработчики.
- В App Router папки задают сегменты URL. `app/blog/[slug]/page.tsx` отображает разные статьи, ожидая параметры маршрута через `await params`.
- Server Components подходят для доступа к серверным данным. Client Components нужны для состояния, эффектов и событий; их точки входа отмечаются `'use client'`.
- `generateStaticParams` возвращает значения динамических параметров для страниц, которые следует сгенерировать заранее.
- Страница на сервере может быть `async`. Клиентский компонент в Next.js не делают `async`; данные передают через props или получают иным клиентским механизмом.
- `app/api/hello/route.ts` экспортирует `GET`, возвращающий `Response.json(...)`.
- `page.tsx` — открытая страница, `layout.tsx` — общий каркас, `loading.tsx` и `error.tsx` — служебные состояния, `route.ts` — HTTP-обработчик.
