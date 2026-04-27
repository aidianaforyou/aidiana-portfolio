# ⚡ БЫСТРЫЙ СТАРТ - Timeweb Cloud

## Домен: aidiana.ru забронирован ✅

## 🚀 Самый быстрый способ (10 минут)

### Шаг 1: Создайте GitHub репозиторий

1. https://github.com/new
2. Название: `aidiana-portfolio`
3. Public
4. Create repository

### Шаг 2: Загрузите код

Скачайте проект из Figma Make (Export).

В терминале:
```bash
cd путь/к/скачанному/проекту
git init
git add .
git commit -m "Initial"
git branch -M main
git remote add origin https://github.com/ВАШ_USERNAME/aidiana-portfolio.git
git push -u origin main
```

### Шаг 3: На Timeweb Cloud

1. Панель: https://timeweb.cloud/my/
2. **Cloud** → **Приложения** → **Создать**
3. Выберите:
   - **Static Site**
   - **Источник: GitHub**
   - **Репозиторий:** ваш репозиторий
   - **Framework:** Vite
   - **Build:** `pnpm install && pnpm build`
   - **Output:** `dist`
   - **Node:** 18
4. **Создать**

### Шаг 4: Подключите домен

1. В приложении → **Домены**
2. **Добавить домен** → `aidiana.ru`
3. Сохранить

**Подождите 10-30 минут** (DNS + SSL)

---

## ✅ Готово!

Сайт будет доступен на:
- ✅ https://aidiana.ru
- ✅ https://www.aidiana.ru

Автоматический HTTPS ✅  
Автодеплой при git push ✅

---

## 🎨 Обновление сайта

```bash
# Внесите изменения
git add .
git commit -m "Обновил фото"
git push
```

Timeweb автоматически обновит сайт за 2-5 минут.

---

## 🔧 Альтернатива (если нет Git)

### Через Vercel (проще)

```bash
npm i -g vercel
cd путь/к/проекту
vercel
vercel --prod
```

Получите URL, например: `https://aidiana.vercel.app`

Потом в Timeweb настройте CNAME:
```
@ → cname.vercel-dns.com
www → cname.vercel-dns.com
```

---

## 📝 Перед запуском проверьте

- [ ] Email: aidianaforyou@protonmail.com ✅
- [ ] Телефон: +7 (912) 856-71-89 ✅
- [ ] ИНН: 183115682060 ✅
- [ ] Telegram: замените `yourusername`
- [ ] Instagram: замените `yourusername`
- [ ] WhatsApp работает (автоматически)

---

**Поехали! 🚀**
