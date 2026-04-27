# Интеграция платежных систем

## Текущая реализация (Demo)

Сейчас реализован UI для трёх методов оплаты:
- **СБП** - с генерацией QR-кода
- **Банковские карты** - форма ввода данных
- **Электронные кошельки** - ЮMoney, Qiwi, WebMoney и др.

## Для продакшна

### 1. СБП (Система быстрых платежей)

**Что нужно:**
- Зарегистрироваться в банке-эквайере (Сбербанк, Тинькофф и др.)
- Получить `merchantId` и `bankId`
- Настроить webhook для уведомлений о платежах

**Генерация QR-кода:**
```typescript
const sbpUrl = `https://qr.nspk.ru/${bankId}/${merchantId}?amount=${amount}&cur=RUB&orderNumber=${orderId}`;
```

**Документация:**
- https://sbp.nspk.ru/

### 2. ЮKassa (бывшая Яндекс.Касса)

**Лучший вариант для РФ:**
- Поддерживает все популярные методы оплаты
- Простая интеграция
- Низкие комиссии (от 2.8%)

**Установка:**
```bash
pnpm add @a2seven/yoo-checkout
```

**Базовая интеграция:**
```typescript
import { YooCheckout } from '@a2seven/yoo-checkout';

const checkout = new YooCheckout({
  shopId: process.env.YOOKASSA_SHOP_ID,
  secretKey: process.env.YOOKASSA_SECRET_KEY,
});

// Создание платежа
const payment = await checkout.createPayment({
  amount: {
    value: amount.toString(),
    currency: 'RUB',
  },
  confirmation: {
    type: 'redirect',
    return_url: 'https://your-site.com/payment/success',
  },
  description: `Заказ #${orderId}`,
});

// Редирект на страницу оплаты
window.location.href = payment.confirmation.confirmation_url;
```

**Документация:**
- https://yookassa.ru/developers

### 3. CloudPayments

**Альтернатива ЮКассе:**
- Хорошая документация
- Виджет для оплаты
- Комиссия от 2.9%

**Установка:**
```bash
pnpm add cloudpayments
```

**Базовая интеграция:**
```typescript
import { CloudPayments } from 'cloudpayments';

const cp = new CloudPayments({
  publicId: process.env.CLOUDPAYMENTS_PUBLIC_ID,
});

cp.charge({
  amount: amount,
  currency: 'RUB',
  description: `Заказ #${orderId}`,
  email: customerEmail,
}, {
  onSuccess: (options) => {
    // Платёж успешен
  },
  onFail: (reason, options) => {
    // Ошибка платежа
  },
});
```

**Документация:**
- https://developers.cloudpayments.ru/

### 4. Тинькофф Эквайринг

**Если основной банк - Тинькофф:**
- Низкие комиссии для клиентов Тинькофф
- API + готовые виджеты

**Документация:**
- https://www.tinkoff.ru/kassa/develop/

## Рекомендуемая архитектура

### Backend (Vercel Functions)

```typescript
// /api/payment/create.ts
export default async function handler(req, res) {
  const { orderId, amount, method } = req.body;

  // Создаём платёж через выбранный провайдер
  const payment = await createPayment(amount, orderId, method);

  return res.json({
    success: true,
    paymentId: payment.id,
    confirmationUrl: payment.confirmation_url, // для редиректа
  });
}

// /api/payment/webhook.ts
export default async function handler(req, res) {
  // Обработка уведомлений от платёжной системы
  const { event, object } = req.body;

  if (event === 'payment.succeeded') {
    // Обновляем статус заказа
    await updateOrderStatus(object.metadata.orderId, 'paid');

    // Отправляем уведомление в Telegram
    await notifyOwner(object.metadata.orderId);
  }

  return res.json({ success: true });
}
```

### Frontend

```typescript
const handlePayment = async () => {
  const response = await fetch('/api/payment/create', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      orderId,
      amount,
      method: paymentMethod,
    }),
  });

  const data = await response.json();

  if (data.confirmationUrl) {
    // Редирект на страницу оплаты
    window.location.href = data.confirmationUrl;
  }
};
```

## Переменные окружения

Добавьте в Vercel:

```env
# ЮKassa
YOOKASSA_SHOP_ID=your_shop_id
YOOKASSA_SECRET_KEY=your_secret_key

# CloudPayments (альтернатива)
CLOUDPAYMENTS_PUBLIC_ID=your_public_id
CLOUDPAYMENTS_API_SECRET=your_api_secret

# СБП
SBP_MERCHANT_ID=your_merchant_id
SBP_BANK_ID=your_bank_id

# Webhook секрет для верификации
PAYMENT_WEBHOOK_SECRET=random_secret_string
```

## Безопасность

1. **Всегда проверяйте подпись webhook** от платёжной системы
2. **Используйте HTTPS** для всех запросов
3. **Не храните данные карт** - используйте токенизацию
4. **Логируйте все транзакции** для аудита
5. **Настройте уведомления** о подозрительной активности

## Тестирование

Все платёжные системы предоставляют тестовые окружения:
- ЮKassa: https://yookassa.ru/developers/payments/testing
- CloudPayments: тестовый режим в настройках
- СБП: sandbox для разработки

## Стоимость

| Провайдер | Комиссия | Подключение | Минимальная сумма |
|-----------|----------|-------------|-------------------|
| ЮKassa | 2.8% + 10₽ | Бесплатно | Нет |
| CloudPayments | 2.9% | Бесплатно | Нет |
| Тинькофф | 2.49% - 2.79% | Бесплатно | Нет |
| СБП | 0.4% - 0.7% | Через банк | 100₽ |

## Следующие шаги

1. Выберите платёжного провайдера (рекомендую ЮKassa)
2. Зарегистрируйтесь и получите API ключи
3. Установите SDK и настройте Vercel Functions
4. Настройте webhook URL в панели провайдера
5. Протестируйте в sandbox режиме
6. Запустите в продакшн
