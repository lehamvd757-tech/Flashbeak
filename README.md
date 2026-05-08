# Электромонтаж — сайт с калькулятором сметы

## Структура проекта

```
elektromontazh/
├── app/
│   ├── layout.js       — HTML-обёртка, шрифты, метатеги
│   ├── globals.css     — все стили (из оригинального HTML)
│   ├── page.js         — статичный контент: хедер, секции, футер
│   └── Calculator.js   — клиентский компонент: калькулятор + вся JS-логика
├── next.config.js
├── vercel.json
└── package.json
```

## Деплой на Vercel

### Вариант 1 — через GitHub (рекомендуется)

1. Создайте репозиторий на GitHub и залейте эту папку:
   ```bash
   git init
   git add .
   git commit -m "init"
   git remote add origin https://github.com/ВАШ_НИК/elektromontazh.git
   git push -u origin main
   ```

2. Зайдите на [vercel.com](https://vercel.com) → **Add New Project**

3. Выберите репозиторий → нажмите **Deploy**

Vercel автоматически определит Next.js и задеплоит сайт.

### Вариант 2 — через Vercel CLI

```bash
npm install -g vercel
vercel login
vercel --prod
```

## Локальный запуск

```bash
npm install
npm run dev
# Открыть http://localhost:3000
```

## Что нужно изменить перед запуском

| Место | Что поменять |
|-------|-------------|
| `app/page.js` — footer | `+7 (XXX) XXX-XX-XX` → реальный номер |
| `app/page.js` — footer | `[Город]` → ваш город |
| `app/page.js` — FAQ | `в пределах [города]` → ваш город/район |
| `app/page.js` — сертификаты | Третья карточка — ваш реальный сертификат |
| `app/Calculator.js` — `sendRequest()` | Подключить Telegram/WhatsApp/Make webhook |
| `app/layout.js` — metadata | Description скорректировать под себя |

## Подключение заявок (Telegram/Make)

В файле `Calculator.js` найдите функцию `sendRequest()` и замените заглушку:

```js
// Пример отправки в Telegram через Make webhook
const response = await fetch('https://hook.eu1.make.com/ВАШ_WEBHOOK', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    contact: contactEl.value,
    comment: mc?.value || '',
    estimate: lastEstimate,
  }),
});
```
