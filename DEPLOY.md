# 🚀 Быстрый деплой визитки

## Вариант 1: GitHub Pages (БЕСПЛАТНО)

### Самый простой способ - всё делается за 5 минут!

**Шаг 1: Создайте репозиторий на GitHub**
1. Идите на https://github.com/new
2. Название: `studio-portfolio`
3. Public
4. Create repository

**Шаг 2: Загрузите код**
```bash
cd /workspaces/default/code
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/ваш-username/studio-portfolio.git
git push -u origin main
```

**Шаг 3: Включите GitHub Pages**
1. Settings → Pages
2. Source: Deploy from a branch
3. Branch: `main` → `/` (root)
4. Save

**Шаг 4: Подключите домен (опционально)**
1. Купите домен на reg.ru (99₽/год)
2. В настройках домена добавьте DNS записи:
   ```
   A record: @ → 185.199.108.153
   A record: @ → 185.199.109.153
   A record: @ → 185.199.110.153
   A record: @ → 185.199.111.153
   CNAME: www → ваш-username.github.io
   ```
3. В GitHub Pages укажите custom domain

**Готово!** Сайт доступен на `https://ваш-username.github.io/studio-portfolio/`

---

## Вариант 2: Netlify (БЕСПЛАТНО)

### Еще проще - drag & drop!

**Шаг 1: Зарегистрируйтесь**
https://app.netlify.com/signup

**Шаг 2: Деплой**
1. Drag & drop папку `/dist` (после сборки)
2. Или подключите GitHub репозиторий
3. Build command: `pnpm build`
4. Publish directory: `dist`

**Шаг 3: Подключите домен**
1. Domain settings → Add custom domain
2. Следуйте инструкциям по настройке DNS

**Готово!** Автоматический SSL, CDN, всё из коробки.

---

## Вариант 3: Vercel (БЕСПЛАТНО)

### Самый быстрый хостинг в мире!

**Шаг 1: Установите CLI**
```bash
npm i -g vercel
vercel login
```

**Шаг 2: Деплой**
```bash
cd /workspaces/default/code
vercel
```

При вопросах:
- Set up and deploy? → **Yes**
- Which scope? → Ваш аккаунт
- Link to existing project? → **No**
- Project name? → `studio-portfolio`
- Directory? → `.` (Enter)
- Override settings? → **No**

**Шаг 3: Продакшн**
```bash
vercel --prod
```

**Шаг 4: Подключите домен**
```bash
vercel domains add ваш-домен.ru
```

Настройте DNS на reg.ru:
```
CNAME: @ → cname.vercel-dns.com
CNAME: www → cname.vercel-dns.com
```

**Готово!** Глобальная CDN, автоматический SSL.

---

## Вариант 4: Reg.ru хостинг

### Если купили домен на reg.ru

**Тариф:** ~200₽/мес (хостинг + домен)

**Шаг 1: Купите хостинг**
https://www.reg.ru/hosting/

**Шаг 2: Загрузите файлы**
1. Панель управления → Файловый менеджер
2. Перейдите в `/public_html/`
3. Удалите все файлы
4. Загрузите содержимое папки `/dist`

**Шаг 3: Настройте домен**
Домен автоматически привяжется к хостингу

**Готово!** Сайт доступен на вашем домене.

---

## Вариант 5: Timeweb

### Российский хостинг

**Бесплатный тариф Cloud**

**Шаг 1: Регистрация**
https://timeweb.cloud/

**Шаг 2: Создайте приложение**
1. Cloud → Создать приложение
2. Выберите **Static Site**
3. Подключите GitHub или загрузите файлы

**Шаг 3: Купите домен .ru**
Домены → Зарегистрировать домен (199₽/год)

**Шаг 4: Привяжите домен**
В настройках приложения добавьте домен

**Готово!** Бесплатный хостинг + домен ~17₽/мес.

---

## 📊 Сравнение вариантов

| Вариант | Скорость | Цена | Сложность | Домен .ru | Рекомендую |
|---------|----------|------|-----------|-----------|------------|
| **GitHub Pages** | Средняя | **Бесплатно** | Легко | Через reg.ru | ⭐⭐⭐ |
| **Netlify** | Высокая | **Бесплатно** | Очень легко | Через reg.ru | ⭐⭐⭐⭐ |
| **Vercel** | Максимальная | **Бесплатно** | Легко | Через reg.ru | ⭐⭐⭐⭐⭐ |
| **Reg.ru** | Средняя | 200₽/мес | Средне | Да | ⭐⭐ |
| **Timeweb** | Средняя | Домен 199₽/год | Легко | Да | ⭐⭐⭐⭐ |

---

## 🎯 Моя рекомендация для визитки

### План А: **Vercel + Reg.ru домен** (99₽/год)

**Почему:**
- ✅ Самый быстрый хостинг в мире
- ✅ Бесплатно навсегда
- ✅ Автоматический SSL
- ✅ Глобальная CDN
- ✅ Деплой за 2 команды

**Стоимость:** ~8₽/месяц (только домен)

**Как:**
1. Купите домен на reg.ru (99-199₽/год)
2. `vercel` → деплой
3. Настройте DNS
4. Готово!

---

### План Б: **Netlify Drop** (бесплатно)

**Если нужно ОЧЕНЬ быстро:**
1. Зайдите на https://app.netlify.com/drop
2. Перетащите папку с сайтом
3. Сайт онлайн через 30 секунд!

Потом можно подключить домен.

---

## 📞 Изменение контактов

Откройте `/src/app/components/Contact.tsx` и замените:

```typescript
// Email
studio@example.com → ваш_email@domain.ru

// Телефон
+7 (900) 000-00-00 → ваш реальный номер

// Telegram
https://t.me/yourusername → ваш telegram

// WhatsApp
https://wa.me/79000000000 → ваш номер (79001234567)

// Instagram
https://instagram.com/yourusername → ваш instagram
```

---

## 🎨 Изменение контента

### Название студии
`/src/app/context/LanguageContext.tsx`:
```typescript
'site.title': 'СТУДИЯ' → 'ВАШЕ НАЗВАНИЕ'
```

### Email в контактах
`/src/app/components/Contact.tsx`

### Локация
`/src/app/context/LanguageContext.tsx`:
```typescript
'contact.location': 'Москва, Россия' → 'Ваш город'
```

---

## ⚡ Быстрый старт (3 минуты)

```bash
# 1. Установите Vercel CLI
npm i -g vercel

# 2. Деплой
cd /workspaces/default/code
vercel

# 3. Продакшн
vercel --prod

# Готово! Копируйте ссылку и пользуйтесь
```

Потом купите домен и подключите его.

---

## 🆘 Нужна помощь?

- Vercel документация: https://vercel.com/docs
- Netlify документация: https://docs.netlify.com
- GitHub Pages: https://pages.github.com

**Хотите пошаговую инструкцию для конкретного варианта - спрашивайте!**
