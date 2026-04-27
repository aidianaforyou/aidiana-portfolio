# Деплой на Vercel

## 1. Создание Telegram Бота

1. Откройте [@BotFather](https://t.me/botfather) в Telegram
2. Отправьте команду `/newbot`
3. Следуйте инструкциям (введите имя и username бота)
4. Скопируйте токен (формат: `123456789:ABCdefGHIjklMNOpqrsTUVwxyz`)

## 2. Получение вашего Telegram ID

1. Откройте [@userinfobot](https://t.me/userinfobot) в Telegram
2. Скопируйте ваш ID (число, например: `123456789`)

## 3. Деплой на Vercel

### Через CLI:

```bash
# Установите Vercel CLI
npm i -g vercel

# Войдите в аккаунт
vercel login

# Деплой
vercel
```

### Через веб-интерфейс:

1. Перейдите на [vercel.com](https://vercel.com)
2. Импортируйте Git репозиторий
3. В настройках добавьте Environment Variables:
   - `TELEGRAM_BOT_TOKEN` = ваш токен от BotFather
   - `TELEGRAM_CHAT_ID` = ваш Telegram ID

## 4. Настройка Webhook (опционально)

После деплоя установите webhook для Telegram бота:

```bash
curl "https://api.telegram.org/bot<YOUR_BOT_TOKEN>/setWebhook?url=https://your-domain.vercel.app/api/telegram/webhook"
```

## 5. Как отправить цену клиенту

Когда вы получите заказ в Telegram:

1. Вы получите фото и описание заказа с ID (например: `ORD-1234567890-abc123`)
2. Чтобы отправить цену, ответьте боту сообщением в формате:
   ```
   ORD-1234567890-abc123 5000
   ```
   где `5000` - это сумма в рублях

3. Клиент автоматически увидит цену на сайте и сможет оплатить

## Локальная разработка

Создайте файл `.env.local`:

```
TELEGRAM_BOT_TOKEN=your_bot_token
TELEGRAM_CHAT_ID=your_chat_id
```

Запустите dev сервер:

```bash
pnpm dev
```

## Важно

- Make не предназначен для сбора PII или обработки реальных платежей
- Для продакшна используйте защищенный бэкенд
- Храните токены в безопасности
- Не коммитьте `.env` файлы в Git
