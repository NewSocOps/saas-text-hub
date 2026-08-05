---

# 🧩 ПОРЦИЯ №1 — README.md (полностью готовый файл)

Это первый обязательный файл в любом репозитории.  
Он должен быть:

- кратким,  
- строгим,  
- техническим,  
- понятным разработчику, который впервые открыл проект.

Ниже — **готовый README.md**, который ты можешь сразу перенести в репозиторий `saas-text-hub`.

---

## 📄 **README.md**

```markdown
# Text Converter Hub — Micro‑SaaS v0.1

Text Converter Hub — это модульный Micro‑SaaS сервис для детерминированных текстовых преобразований.  
Проект построен по строгой архитектурной линии:

**Vision Documentation → Release Documentation → Tests → Code → CI/CD**

Версия v0.1 включает 5 основных конвертеров и минимальный REST API.

---

## 🚀 Функциональность v0.1

### Конвертеры
- **Slugify** — преобразование строки в `kebab-case`
- **Base64 Encode**
- **Base64 Decode**
- **UUID v4 Generator**
- **Case Converter**
  - lower
  - upper
  - title
  - snake
  - kebab

---

## 🧪 Тесты

Проект покрыт тестами:

```
/tests
  /unit
  /api
  /integration
```

Запуск тестов:

```bash
npm test
```

---

## 🛠 Запуск проекта

### Установка зависимостей
```bash
npm install
```

### Запуск в режиме разработки
```bash
npm run dev
```

### Сборка
```bash
npm run build
```

### Запуск собранной версии
```bash
npm start
```

---

## 🌐 REST API

### POST /api/v1/slugify
```json
{ "input": "Hello World!" }
```
Ответ:
```json
{ "result": "hello-world" }
```

### POST /api/v1/base64/encode
```json
{ "input": "test" }
```

### POST /api/v1/base64/decode
```json
{ "input": "dGVzdA==" }
```

### POST /api/v1/uuid
```json
{}
```

### POST /api/v1/case
```json
{ "mode": "snake", "input": "Hello World" }
```

---

## 📚 Документация

- **Vision Documentation** — `/docs/vision.md`  
- **Release Documentation v0.1** — `/docs/release/v0.1.md`

(Файлы будут добавлены в следующих порциях.)

---

## 📦 Структура проекта

```
src/
  app.ts
  server.ts
  core/
    errors.ts
  converters/
    slugify.ts
    base64.ts
    uuid.ts
    case.ts

tests/
  unit/
  api/
  integration/
  utils/
```

---

## 🔧 Технологии

- Node.js  
- TypeScript  
- Express  
- Jest  
- Supertest  

---

## 📄 Лицензия

MIT
```

---
