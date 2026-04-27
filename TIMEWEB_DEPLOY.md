# 🚀 Деплой на Timeweb Cloud

## Домен: aidiana.ru

### Вариант 1: Через GitHub (РЕКОМЕНДУЮ)

Это самый простой способ - автоматический деплой при каждом изменении.

#### 1.1. Создайте репозиторий на GitHub

1. Идите на https://github.com/new
2. Название: `aidiana-portfolio` (или любое)
3. **Public** (или Private)
4. **НЕ** добавляйте README, .gitignore
5. Create repository

#### 1.2. Загрузите код

Скачайте проект из Figma Make (кнопка Export/Download).

Распакуйте и выполните в терминале:

```bash
cd /путь/к/проекту
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/ваш-username/aidiana-portfolio.git
git push -u origin main
```

#### 1.3. Создайте приложение на Timeweb

1. Войдите в панель Timeweb: https://timeweb.cloud/my/
2. Перейдите в раздел **"Cloud"** → **"Приложения"**
3. Нажмите **"Создать приложение"**

**Настройки:**
- **Тип:** Static Site (статический сайт)
- **Источник:** GitHub
- **Репозиторий:** выберите ваш репозиторий
- **Ветка:** main
- **Framework:** Vite
- **Build command:** `pnpm install && pnpm build`
- **Output directory:** `dist`
- **Node version:** 18

4. Нажмите **"Создать"**

#### 1.4. Подключите домен

1. В настройках приложения найдите раздел **"Домены"**
2. Нажмите **"Добавить домен"**
3. Выберите **aidiana.ru** из списка
4. SSL сертификат установится автоматически
5. Подождите 5-10 минут

**Готово!** Сайт доступен на https://aidiana.ru 🎉

---

### Вариант 2: Загрузка файлов вручную

Если не хотите использовать GitHub.

#### 2.1. Подготовьте файлы

Проблема: Figma Make не позволяет делать полноценный build.

**Решение:** Используйте Vercel или Netlify для билда, а затем перенесите на Timeweb.

#### 2.2. Build на Vercel (временно)

```bash
# Установите Vercel CLI
npm i -g vercel

# Build проекта
cd /путь/к/проекту
vercel build --prod

# Файлы будут в папке .vercel/output/static
```

#### 2.3. Загрузите на Timeweb

1. В панели Timeweb: **Cloud** → **Static Site**
2. **"Создать приложение"** → **"Загрузить файлы"**
3. Загрузите содержимое папки `.vercel/output/static`
4. Подключите домен **aidiana.ru**

---

### Вариант 3: Vercel + перенаправление домена

Самый быстрый вариант (если Timeweb сложно).

#### 3.1. Деплой на Vercel

```bash
npm i -g vercel
vercel
vercel --prod
```

Получите URL: `https://aidiana-portfolio.vercel.app`

#### 3.2. Настройте DNS на Timeweb

1. Панель Timeweb → **Домены** → **aidiana.ru** → **DNS**
2. Добавьте записи:

```
CNAME: @ → cname.vercel-dns.com
CNAME: www → cname.vercel-dns.com
```

3. В Vercel: Settings → Domains → Add domain → `aidiana.ru`

**Готово!** Сайт на https://aidiana.ru через Vercel

---

## 🎯 Рекомендация

Используйте **Вариант 1 (GitHub)** потому что:

✅ Автоматический деплой при изменениях  
✅ История версий  
✅ Откат на предыдущую версию  
✅ Легко обновлять контент  
✅ Бесплатно навсегда на Timeweb Cloud  

---

## 📋 Checklist перед деплоем

- [ ] Email изменен на `aidianaforyou@protonmail.com` ✅
- [ ] Телефон изменен на `+7 (912) 856-71-89` ✅
- [ ] ИНН добавлен: `183115682060` ✅
- [ ] Замените `yourusername` на реальные соцсети
  - [ ] Telegram
  - [ ] Instagram
- [ ] Проверьте все фото в портфолио
- [ ] Проверьте тексты на русском и английском

---

## 🆘 Если возникли проблемы

### Build не работает

**Проблема:** Figma Make не поддерживает полноценный build.

**Решение:**
1. Экспортируйте проект
2. Установите зависимости локально: `pnpm install`
3. Соберите: `pnpm build`
4. Загрузите папку `dist` на Timeweb

### Домен не работает

**Подождите:** DNS обновление занимает до 24 часов (обычно 1-2 часа).

**Проверьте:** 
```bash
# В терминале
nslookup aidiana.ru
```

### SSL не работает

**Подождите:** Timeweb автоматически установит Let's Encrypt (5-30 минут).

---

## 📞 Поддержка Timeweb

- Чат: https://timeweb.cloud/support
- Email: support@timeweb.ru
- Telegram: @timeweb_bot

---

## 🎨 Обновление сайта

### Через GitHub (если используете Вариант 1)

1. Внесите изменения в код
2. Commit и Push:
```bash
git add .
git commit -m "Обновление контактов"
git push
```
3. Timeweb автоматически задеплоит новую версию (2-5 минут)

### Вручную

1. Пересоберите проект
2. Загрузите новые файлы через панель Timeweb

---

**Сайт готов к запуску! 🚀**

Домен: https://aidiana.ru
