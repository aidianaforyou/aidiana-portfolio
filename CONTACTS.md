# 📝 Как изменить контакты

## Быстрая настройка контактов

### 1. Email

Файл: `/src/app/components/Contact.tsx`

Найдите и замените:
```tsx
studio@example.com
```
на ваш реальный email.

---

### 2. Телефон

Файл: `/src/app/components/Contact.tsx`

Найдите и замените:
```tsx
+7 (900) 000-00-00
```

И:
```tsx
tel:+79000000000
```

На ваш номер (формат: +79001234567).

---

### 3. Telegram

Файл: `/src/app/components/Contact.tsx`

Найдите:
```tsx
https://t.me/yourusername
```

Замените на:
```tsx
https://t.me/ваш_username
```

---

### 4. WhatsApp

Файл: `/src/app/components/Contact.tsx`

Найдите:
```tsx
https://wa.me/79000000000
```

Замените на ваш номер (без + и пробелов):
```tsx
https://wa.me/79123456789
```

---

### 5. Instagram

Файл: `/src/app/components/Contact.tsx`

Найдите:
```tsx
https://instagram.com/yourusername
```

Замените на:
```tsx
https://instagram.com/ваш_username
```

---

### 6. Локация

Файл: `/src/app/context/LanguageContext.tsx`

Найдите (в русском разделе):
```typescript
'contact.location': 'Москва, Россия',
```

Замените на:
```typescript
'contact.location': 'Ваш город, Страна',
```

Найдите (в английском разделе):
```typescript
'contact.location': 'New York, NY',
```

Замените на:
```typescript
'contact.location': 'Your City',
```

---

### 7. Название студии

Файл: `/src/app/context/LanguageContext.tsx`

Найдите (в русском разделе):
```typescript
'site.title': 'СТУДИЯ',
```

Замените на:
```typescript
'site.title': 'ВАШЕ НАЗВАНИЕ',
```

Найдите (в английском разделе):
```typescript
'site.title': 'STUDIO',
```

Замените на:
```typescript
'site.title': 'YOUR NAME',
```

---

## Полный список файлов для редактирования

1. **Контакты:**
   - `/src/app/components/Contact.tsx`
   
2. **Переводы:**
   - `/src/app/context/LanguageContext.tsx`

3. **Фотографии проектов:**
   - `/src/app/components/Home.tsx` (ссылки Unsplash)

---

## Пример полной замены контактов

### Contact.tsx:

Было:
```tsx
<a href="mailto:studio@example.com">
  studio@example.com
</a>
```

Стало:
```tsx
<a href="mailto:info@photo-studio.ru">
  info@photo-studio.ru
</a>
```

Было:
```tsx
<a href="tel:+79000000000">
  +7 (900) 000-00-00
</a>
```

Стало:
```tsx
<a href="tel:+79161234567">
  +7 (916) 123-45-67
</a>
```

---

После изменений пересоберите проект:
```bash
pnpm build
```

И задеплойте заново!
