import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

type Language = 'ru' | 'en';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const translations: Record<Language, Record<string, string>> = {
  ru: {
    // Header
    'site.title': 'СТУДИЯ',
    'nav.work': 'Работы',
    'nav.studio': 'Студия',
    'nav.contact': 'Контакты',

    // Home
    'home.hero.title': 'Фотография\nна основе ИИ\nпереосмыслена',
    'home.hero.description': 'Бутик-студия, специализирующаяся на высококлассных фотосессиях с использованием ИИ для взыскательных клиентов в бизнесе и частном секторе.',

    // Projects
    'project.1.title': 'Эфирные портреты',
    'project.1.category': 'Персональный брендинг',
    'project.2.title': 'Корпоративная элегантность',
    'project.2.category': 'Бизнес-кампания',
    'project.3.title': 'Редакционная серия',
    'project.3.category': 'Журнальная публикация',
    'project.4.title': 'Минималистичная коммерция',
    'project.4.category': 'Электронная коммерция',
    'project.5.title': 'Архитектурное присутствие',
    'project.5.category': 'Фирменный стиль',
    'project.6.title': 'Тактильные нарративы',
    'project.6.category': 'Арт-дирекшн',

    // Case Study
    'case.back': 'Назад к работам',
    'case.1.client': 'Частный клиент',
    'case.1.description': 'Медитация о присутствии и идентичности через вычислительную фотографию. Этот проект исследует пересечение человеческой сущности и алгоритмической интерпретации.',
    'case.1.process.1': 'Разработка начальной концепции через аналоговые наброски',
    'case.1.process.2': 'Обучение ИИ-модели на кураторских эстетических референсах',
    'case.1.process.3': 'Итеративная доработка освещения и композиции',
    'case.1.process.4': 'Финальная цветокоррекция и текстурная постобработка',

    'case.2.client': 'Fortune 500',
    'case.2.description': 'Переосмысление руководящей портретной съемки для новой эры лидерства. Чистая, уверенная и лишенная традиционных корпоративных клише.',
    'case.2.process.1': 'Аудит бренда и разработка визуального языка',
    'case.2.process.2': 'Сканирование окружения и поиск локаций',
    'case.2.process.3': 'Калибровка пользовательской ИИ-модели для согласованности бренда',
    'case.2.process.4': 'Доставка ресурсов в различных форматах и создание руководства по стилю',

    'case.3.client': 'Vogue Business',
    'case.3.description': 'Визуальное эссе, исследующее современную роскошь через призму вычислительного искусства.',
    'case.3.process.1': 'Согласование редакционной концепции с креативным директором',
    'case.3.process.2': 'Курирование референсов и разработка мудборда',
    'case.3.process.3': 'ИИ-ассистированные тесты композиции и освещения',
    'case.3.process.4': 'Финальная ретушь и редакционная доставка',

    'case.4.client': 'Luxury Retail',
    'case.4.description': 'Предметная фотография, сведенная к своей сути, позволяющая форме и материальности говорить самим за себя.',
    'case.4.process.1': 'Анализ продукта и изучение материалов',
    'case.4.process.2': 'Оптимизация настройки освещения',
    'case.4.process.3': 'ИИ-усиленное сохранение деталей',
    'case.4.process.4': 'Генерация ресурсов с различных ракурсов',

    'case.5.client': 'Дизайн-студия',
    'case.5.description': 'Портретная съемка в окружающей среде, позиционирующая людей в тщательно скомпонованных архитектурных пространствах.',
    'case.5.process.1': 'Оценка пространства и картирование естественного освещения',
    'case.5.process.2': 'Композиционные исследования и тесты перспективы',
    'case.5.process.3': 'Интеграция ИИ для улучшения окружающей среды',
    'case.5.process.4': 'Финальная архитектурная ретушь',

    'case.6.client': 'Частная коллекция',
    'case.6.description': 'Исследование текстуры, материальности и сенсорного опыта фотографии через ИИ.',
    'case.6.process.1': 'Концептуальная разработка и поиск материалов',
    'case.6.process.2': 'Тактильное экспериментирование и изучение поверхностей',
    'case.6.process.3': 'ИИ-усиление текстур и наложение зерна',
    'case.6.process.4': 'Печать и архивная отделка',

    'case.process': 'Процесс',
    'case.materials': 'Исследования отсканированных материалов',

    // Studio
    'studio.title': 'Студия',
    'studio.philosophy.title': 'Философия',
    'studio.philosophy.p1': 'Мы верим в пересечение человеческой интуиции и вычислительной точности. Наш подход убирает излишки, раскрывая существенный характер наших субъектов через фотографию на основе ИИ.',
    'studio.philosophy.p2': 'Каждый проект начинается с сдержанности — приверженности минимализму, который позволяет работе дышать, а субъекту проявиться.',

    'studio.services.title': 'Услуги',
    'studio.services.1.title': 'Персональный брендинг',
    'studio.services.1.description': 'Возвышенная портретная съемка для руководителей, творческих людей и личностей, стремящихся к утонченной визуальной идентичности. Каждая сессия адаптирована для передачи подлинного присутствия через вычислительное искусство.',
    'studio.services.2.title': 'Корпоративные кампании',
    'studio.services.2.description': 'Комплексные визуальные стратегии для брендов, требующих изысканности. От предметной фотографии до портретной съемки в окружающей среде, мы создаем целостные, вневременные изображения.',
    'studio.services.3.title': 'Редакционные материалы и арт-дирекшн',
    'studio.services.3.description': 'Концептуальная работа для изданий и творческих проектов. Мы тесно сотрудничаем с редакторами и креативными директорами для реализации уникальных видений.',

    'studio.process.title': 'Процесс',
    'studio.process.1.title': '01 — Открытие',
    'studio.process.1.description': 'Мы начинаем с беседы — понимания вашего видения, ограничений и стремлений. Этот этап закладывает концептуальную основу.',
    'studio.process.2.title': '02 — Курирование',
    'studio.process.2.description': 'Сбор референсов и калибровка эстетики. Мы собираем визуальные мудборды и обучаем пользовательские ИИ-модели под желаемую эстетику.',
    'studio.process.3.title': '03 — Исполнение',
    'studio.process.3.description': 'Сама съемка — сфокусированная, эффективная сессия, направляемая нашими вычислительными инструментами и отточенная человеческим управлением.',
    'studio.process.4.title': '04 — Доработка',
    'studio.process.4.description': 'Постобработка, где работа возвышается. Цветокоррекция, текстурное улучшение и финальные корректировки композиции.',

    'studio.clients.title': 'Избранные клиенты',
    'studio.clients.1': 'Частные инвестиционные партнеры',
    'studio.clients.2': 'Architectural Digest',
    'studio.clients.3': 'Vogue Business',
    'studio.clients.4': 'Руководители Fortune 500',
    'studio.clients.5': 'Креативные агентства',
    'studio.clients.6': 'Люксовый ритейл',

    // Contact
    'contact.title': 'Контакты',
    'contact.location': 'Москва, Россия',
    'contact.appointment': 'Только по предварительной записи',
    'contact.copyright': '© 2026 ИП Перевозчикова Д.А. Все права защищены.',

    // 404
    'notfound.title': 'Страница не найдена',
    'notfound.description': 'К сожалению, запрошенная страница не существует или была удалена.',
    'notfound.home': 'Вернуться на главную',

    // Order
    'nav.order': 'Заказать',
    'order.title': 'Заказать съемку',
    'order.upload.title': 'Загрузите ваше фото',
    'order.upload.prompt': 'Нажмите или перетащите фото',
    'order.upload.change': 'Нажмите, чтобы изменить фото',
    'order.brief.title': 'Техническое задание',
    'order.brief.placeholder': 'Опишите ваши пожелания: количество фото, фон, локация, поза, стиль, настроение...',
    'order.brief.hint': 'Чем детальнее описание, тем точнее мы поймем ваше видение.',
    'order.button.submit': 'Отправить заявку',
    'order.button.sending': 'Отправка...',
    'order.waiting.title': 'Ожидание стоимости',
    'order.waiting.description': 'Мы рассчитываем стоимость вашего заказа',
    'order.waiting.orderId': 'ID заказа',
    'order.payment.title': 'К оплате',
    'order.payment.sbp': 'СБП',
    'order.payment.sbp.title': 'Оплата через Систему быстрых платежей',
    'order.payment.sbp.description': 'Отсканируйте QR-код в приложении вашего банка',
    'order.payment.sbp.hint': 'Работает с любым российским банком',
    'order.payment.sbp.scan': 'Наведите камеру на QR-код',
    'order.payment.card': 'Карта',
    'order.payment.card.title': 'Оплата банковской картой',
    'order.payment.card.description': 'Принимаем Visa, Mastercard и МИР',
    'order.payment.card.number': 'Номер карты',
    'order.payment.card.expiry': 'Срок действия',
    'order.payment.card.cvv': 'CVV',
    'order.payment.card.holder': 'Владелец карты',
    'order.payment.button': 'Оплатить',
    'order.payment.confirm': 'Я оплатил',
    'order.payment.yookassa': 'Другие',
    'order.payment.yookassa.title': 'Электронные кошельки и банки',
    'order.payment.yookassa.description': 'Выберите удобный способ оплаты',
    'order.payment.yookassa.redirect': 'Вы будете перенаправлены на страницу оплаты',
    'order.completed.title': 'Заказ оформлен',
    'order.completed.description': 'Спасибо за ваш заказ! Мы свяжемся с вами в ближайшее время для уточнения деталей и начала работы.',
    'order.error.fillFields': 'Пожалуйста, загрузите фото и заполните техническое задание',
    'order.error.sendFailed': 'Ошибка при отправке заявки. Попробуйте еще раз.',
    'order.demo.banner': 'Заказ будет симулирован (не отправлен в Telegram). Цена появится через 10 секунд.',
    'order.demo.console': 'Откройте консоль браузера (F12), чтобы увидеть детали заказа',
  },
  en: {
    // Header
    'site.title': 'STUDIO',
    'nav.work': 'Work',
    'nav.studio': 'Studio',
    'nav.contact': 'Contact',

    // Home
    'home.hero.title': 'AI-Driven\nPhotography\nRedefined',
    'home.hero.description': 'A boutique studio specializing in high-end AI photo shoots for discerning clients in business and private sectors.',

    // Projects
    'project.1.title': 'Ethereal Portraits',
    'project.1.category': 'Personal Branding',
    'project.2.title': 'Corporate Elegance',
    'project.2.category': 'Business Campaign',
    'project.3.title': 'Editorial Series',
    'project.3.category': 'Magazine Feature',
    'project.4.title': 'Minimalist Commerce',
    'project.4.category': 'E-commerce',
    'project.5.title': 'Architectural Presence',
    'project.5.category': 'Brand Identity',
    'project.6.title': 'Tactile Narratives',
    'project.6.category': 'Art Direction',

    // Case Study
    'case.back': 'Back to Work',
    'case.1.client': 'Private Client',
    'case.1.description': 'A meditation on presence and identity through computational photography. This project explores the intersection of human essence and algorithmic interpretation.',
    'case.1.process.1': 'Initial concept development through analog sketching',
    'case.1.process.2': 'AI model training on curated aesthetic references',
    'case.1.process.3': 'Iterative refinement of lighting and composition',
    'case.1.process.4': 'Final color grading and textural post-production',

    'case.2.client': 'Fortune 500',
    'case.2.description': 'Redefining executive portraiture for a new era of leadership. Clean, confident, and devoid of traditional corporate clichés.',
    'case.2.process.1': 'Brand audit and visual language development',
    'case.2.process.2': 'Environmental scanning and location scouting',
    'case.2.process.3': 'Custom AI model calibration for brand consistency',
    'case.2.process.4': 'Multi-format asset delivery and style guide creation',

    'case.3.client': 'Vogue Business',
    'case.3.description': 'A visual essay examining contemporary luxury through the lens of computational artistry.',
    'case.3.process.1': 'Editorial concept alignment with creative director',
    'case.3.process.2': 'Reference curation and mood board development',
    'case.3.process.3': 'AI-assisted composition and lighting tests',
    'case.3.process.4': 'Final retouching and editorial delivery',

    'case.4.client': 'Luxury Retail',
    'case.4.description': 'Product photography stripped to its essence, allowing form and materiality to speak.',
    'case.4.process.1': 'Product analysis and material study',
    'case.4.process.2': 'Lighting setup optimization',
    'case.4.process.3': 'AI-enhanced detail preservation',
    'case.4.process.4': 'Multi-angle asset generation',

    'case.5.client': 'Design Firm',
    'case.5.description': 'Environmental portraiture that positions individuals within carefully composed architectural spaces.',
    'case.5.process.1': 'Space evaluation and natural light mapping',
    'case.5.process.2': 'Compositional studies and perspective tests',
    'case.5.process.3': 'AI integration for environmental enhancement',
    'case.5.process.4': 'Final architectural retouching',

    'case.6.client': 'Private Collection',
    'case.6.description': 'Exploring texture, materiality, and the sensory experience of photography through AI.',
    'case.6.process.1': 'Conceptual development and material sourcing',
    'case.6.process.2': 'Tactile experimentation and surface studies',
    'case.6.process.3': 'AI texture enhancement and grain overlay',
    'case.6.process.4': 'Print production and archival finishing',

    'case.process': 'The Process',
    'case.materials': 'Scanned Material Studies',

    // Studio
    'studio.title': 'Studio',
    'studio.philosophy.title': 'Philosophy',
    'studio.philosophy.p1': 'We believe in the intersection of human intuition and computational precision. Our approach strips away excess, revealing the essential character of our subjects through AI-driven photography.',
    'studio.philosophy.p2': 'Every project begins with restraint—a commitment to minimalism that allows the work to breathe and the subject to emerge.',

    'studio.services.title': 'Services',
    'studio.services.1.title': 'Personal Branding',
    'studio.services.1.description': 'Elevated portraiture for executives, creatives, and individuals seeking a refined visual identity. Each session is tailored to capture authentic presence through computational artistry.',
    'studio.services.2.title': 'Corporate Campaigns',
    'studio.services.2.description': 'Comprehensive visual strategies for brands demanding sophistication. From product photography to environmental portraiture, we deliver cohesive, timeless imagery.',
    'studio.services.3.title': 'Editorial & Art Direction',
    'studio.services.3.description': 'Concept-driven work for publications and creative projects. We collaborate closely with editors and creative directors to realize singular visions.',

    'studio.process.title': 'The Process',
    'studio.process.1.title': '01 — Discovery',
    'studio.process.1.description': 'We begin with conversation—understanding your vision, constraints, and aspirations. This phase establishes the conceptual foundation.',
    'studio.process.2.title': '02 — Curation',
    'studio.process.2.description': 'Reference gathering and aesthetic calibration. We assemble visual mood boards and train custom AI models to match your desired aesthetic.',
    'studio.process.3.title': '03 — Execution',
    'studio.process.3.description': 'The shoot itself—a focused, efficient session guided by our computational tools and refined through human direction.',
    'studio.process.4.title': '04 — Refinement',
    'studio.process.4.description': 'Post-production where the work is elevated. Color grading, textural enhancement, and final composition adjustments.',

    'studio.clients.title': 'Select Clients',
    'studio.clients.1': 'Private Equity Partners',
    'studio.clients.2': 'Architectural Digest',
    'studio.clients.3': 'Vogue Business',
    'studio.clients.4': 'Fortune 500 Executives',
    'studio.clients.5': 'Creative Agencies',
    'studio.clients.6': 'Luxury Retail',

    // Contact
    'contact.title': 'Contact',
    'contact.location': 'New York, NY',
    'contact.appointment': 'By Appointment Only',
    'contact.copyright': '© 2026 IE Perevozchikova D.A. All rights reserved.',

    // 404
    'notfound.title': 'Page Not Found',
    'notfound.description': 'Sorry, the page you are looking for does not exist or has been removed.',
    'notfound.home': 'Return Home',

    // Order
    'nav.order': 'Order',
    'order.title': 'Order a Shoot',
    'order.upload.title': 'Upload Your Photo',
    'order.upload.prompt': 'Click or drag to upload photo',
    'order.upload.change': 'Click to change photo',
    'order.brief.title': 'Project Brief',
    'order.brief.placeholder': 'Describe your vision: number of photos, background, location, pose, style, mood...',
    'order.brief.hint': 'The more detailed your description, the better we understand your vision.',
    'order.button.submit': 'Submit Request',
    'order.button.sending': 'Sending...',
    'order.waiting.title': 'Awaiting Quote',
    'order.waiting.description': 'We are calculating the cost of your project',
    'order.waiting.orderId': 'Order ID',
    'order.payment.title': 'Amount Due',
    'order.payment.sbp': 'SBP',
    'order.payment.sbp.title': 'Fast Payment System',
    'order.payment.sbp.description': 'Scan QR code in your banking app',
    'order.payment.sbp.hint': 'Works with any Russian bank',
    'order.payment.sbp.scan': 'Point your camera at the QR code',
    'order.payment.card': 'Card',
    'order.payment.card.title': 'Pay by Bank Card',
    'order.payment.card.description': 'We accept Visa, Mastercard and MIR',
    'order.payment.card.number': 'Card Number',
    'order.payment.card.expiry': 'Expiry Date',
    'order.payment.card.cvv': 'CVV',
    'order.payment.card.holder': 'Cardholder Name',
    'order.payment.button': 'Pay Now',
    'order.payment.confirm': 'I have paid',
    'order.payment.yookassa': 'Other',
    'order.payment.yookassa.title': 'E-wallets and Banks',
    'order.payment.yookassa.description': 'Choose your preferred payment method',
    'order.payment.yookassa.redirect': 'You will be redirected to the payment page',
    'order.completed.title': 'Order Placed',
    'order.completed.description': 'Thank you for your order! We will contact you shortly to discuss details and begin work.',
    'order.error.fillFields': 'Please upload a photo and fill in the project brief',
    'order.error.sendFailed': 'Error submitting request. Please try again.',
    'order.demo.banner': 'Order will be simulated (not sent to Telegram). Price will appear in 10 seconds.',
    'order.demo.console': 'Open browser console (F12) to see order details',
  },
};

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>(() => {
    const saved = localStorage.getItem('language');
    return (saved as Language) || 'ru';
  });

  useEffect(() => {
    localStorage.setItem('language', language);
  }, [language]);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
  };

  const t = (key: string): string => {
    return translations[language][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return context;
}
