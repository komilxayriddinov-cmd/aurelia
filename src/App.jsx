// App.jsx
import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  ShieldCheck,
  Sparkles,
  Truck,
  Award,
  X,
  Plus,
  Minus,
  Trash2,
  Send,
  ShoppingBag,
  Heart,
} from 'lucide-react';
import Header from './components/Header';
import ProductCard from './components/ProductCard';
import Footer from './components/Footer';
import './App.css';
const TELEGRAM_USERNAME = 'aurelia_concierge'; // O'zingizning Telegram username'ingizni qo'ying

const TRANSLATIONS = {
  uz: {
    nav: {
      catalog: 'Katalog',
      rings: 'Uzuklar',
      necklaces: 'Marjonlar',
      earrings: "Sirg'alar",
      bracelets: 'Bilaguzuklar',
      watches: 'Soatlar',
      atelier: 'Atelye',
    },
    categories: {
      all: 'Barchasi',
      rings: 'Uzuklar',
      necklaces: 'Marjonlar',
      earrings: "Sirg'alar",
      bracelets: 'Bilaguzuklar',
      watches: 'Soatlar',
    },
    searchPlaceholder: 'Uzuk, brilyant, 750 proba bo‘yicha qidirish...',
    clear: 'Tozalash',
    newBadge: 'Yangi',
    addToBag: 'Savatchaga',
    quickView: 'Tezkor ko‘rish',
    wishlistLabel: 'Sevimlilarga qo‘shish',
    standardSize: 'Standart',
    hero: {
      eyebrow: 'AURELIA HAUTE JOAILLERIE · 2026',
      titleStart: 'Abadiy nafislik va ',
      titleAccent: 'sof nur',
      titleEnd: ' uyg‘unligi',
      desc: 'Har bir AURELIA zargarlik asari 585 va 750 probali oltin hamda GIA sertifikatiga ega tabiiy olmoslardan qo‘l mehnati bilan yaratiladi.',
      exploreBtn: 'Kolleksiyani ko‘rish',
      atelierBtn: 'Individual buyurtma',
      stat1Val: '750 / 585',
      stat1Label: 'Davlat probasi',
      stat2Val: 'GIA',
      stat2Label: 'Olmos sertifikati',
      stat3Val: '100%',
      stat3Label: 'Qo‘l mehnati',
      badgeTop: 'Eksklyuziv kolleksiya',
      badgeTitle: 'Solitaire Royale 1.2 ct',
    },
    trust: [
      { title: 'Rasmiy Davlat Probasi', desc: '585, 750 oltin va 925 kumush kafolati' },
      { title: 'GIA Sertifikatlangan Toshlar', desc: 'Tabiiy brilyant, zumrad va yoqutlar' },
      { title: 'Bepul Sug‘urtalangan Yetkazish', desc: 'Toshkent bo‘ylab 2 soat ichida' },
      { title: 'Umrbod Servis Kafolati', desc: 'Bepul tozalash va jilolash xizmati' },
    ],
    catalog: {
      eyebrow: 'TANLANGAN ASARLAR',
      title: 'Zargarlik Kolleksiyasi',
      desc: 'Kundalik nafislikdan tortib unutilmas marosimlar uchun mo‘ljallangan eksklyuziv buyumlar.',
      allPurities: 'Barcha probalar',
      sortFeatured: 'Saralanganlar',
      sortPriceAsc: 'Narx: arzondan qimmatga',
      sortPriceDesc: 'Narx: qimmatdan arzonga',
      emptyTitle: 'Hech narsa topilmadi',
      emptyDesc: 'Qidiruv so‘rovi yoki filtrlarni o‘zgartirib ko‘ring.',
      resetFilters: 'Filtrlarni tozalash',
    },
    editorial: {
      eyebrow: 'AURELIA ATELIER',
      title: 'Sizning tasavvuringizdagi individual zargarlik buyumi',
      desc: 'Unashtiruv uzugi yoki oilaviy meros bo‘lib qoladigan noyob taqinchoq yaratmoqchimisiz? Zargarlarimiz 3D eskizdan tortib tayyor qadoqlashgacha barcha jarayonni siz bilan birga amalga oshiradi.',
      cta: 'Konsultatsiya olish',
    },
    modal: {
      purity: 'Proba',
      weight: 'Vazni',
      stone: 'Qimmatbaho tosh',
      metal: 'Metall turi',
      selectSize: 'O‘lchamni tanlang',
      addBtn: 'Savatchaga qo‘shish',
    },
    drawer: {
      cartTitle: 'Sizning savatchangiz',
      wishlistTitle: 'Sevimli buyumlar',
      emptyCart: 'Savatchangiz hozircha bo‘sh.',
      emptyWishlist: 'Sevimlilar ro‘yxatida hali mahsulot yo‘q.',
      moveToCart: 'Savatchaga o‘tkazish',
      namePlaceholder: 'Ismingiz',
      phonePlaceholder: 'Telefon raqamingiz (+998...)',
      total: 'Jami summa:',
      orderTelegram: 'Telegram orqali buyurtma berish',
      sizeLabel: 'O‘lcham',
    },
    footer: {
      brandDesc:
        'AURELIA — zamonaviy me’moriy chiziqlar va klassik zargarlik san’atini birlashtiruvchi premium zargarlik uyi.',
      collectionsTitle: 'Kolleksiyalar',
      boutiqueTitle: 'Toshkent Butigi',
      address: 'Toshkent sh., Amir Temur shoh ko‘chasi, 108-uy',
      newsletterTitle: 'Yopiq taqdimotlar',
      newsletterDesc: 'Yangi kolleksiyalar va maxsus takliflardan birinchi bo‘lib xabardor bo‘ling.',
      emailPlaceholder: 'Email manzilingiz',
      subscribeBtn: 'A’zo bo‘lish',
      subscribedMsg: 'Rahmat! Siz AURELIA klubiga muvaffaqiyatli obuna bo‘ldingiz.',
      rights: 'Barcha huquqlar himoyalangan.',
    },
  },
  ru: {
    nav: {
      catalog: 'Каталог',
      rings: 'Кольца',
      necklaces: 'Колье',
      earrings: 'Серьги',
      bracelets: 'Браслеты',
      watches: 'Часы',
      atelier: 'Ателье',
    },
    categories: {
      all: 'Все',
      rings: 'Кольца',
      necklaces: 'Колье',
      earrings: 'Серьги',
      bracelets: 'Браслеты',
      watches: 'Часы',
    },
    searchPlaceholder: 'Поиск по кольцам, бриллиантам, 750 пробе...',
    clear: 'Сбросить',
    newBadge: 'Новинка',
    addToBag: 'В корзину',
    quickView: 'Быстрый просмотр',
    wishlistLabel: 'В избранное',
    standardSize: 'Стандарт',
    hero: {
      eyebrow: 'AURELIA HAUTE JOAILLERIE · 2026',
      titleStart: 'Вечная эстетика и ',
      titleAccent: 'чистый свет',
      titleEnd: ' благородных камней',
      desc: 'Каждое украшение AURELIA создаётся вручную из золота 585 и 750 пробы с природными бриллиантами, сертифицированными GIA.',
      exploreBtn: 'Смотреть коллекцию',
      atelierBtn: 'Индивидуальный заказ',
      stat1Val: '750 / 585',
      stat1Label: 'Государственная проба',
      stat2Val: 'GIA',
      stat2Label: 'Сертификат камней',
      stat3Val: '100%',
      stat3Label: 'Ручная работа',
      badgeTop: 'Эксклюзив',
      badgeTitle: 'Solitaire Royale 1.2 ct',
    },
    trust: [
      { title: 'Государственная проба', desc: 'Гарантия золота 585, 750 и серебра 925' },
      { title: 'Камни с сертификатом GIA', desc: 'Природные бриллианты, изумруды и рубины' },
      { title: 'Застрахованная доставка', desc: 'По Ташкенту в течение 2 часов' },
      { title: 'Пожизненный сервис', desc: 'Бесплатная чистка и полировка изделий' },
    ],
    catalog: {
      eyebrow: 'ИЗБРАННЫЕ ИЗДЕЛИЯ',
      title: 'Ювелирная Коллекция',
      desc: 'Изысканные украшения для повседневной элегантности и особенных моментов жизни.',
      allPurities: 'Все пробы',
      sortFeatured: 'Рекомендуемые',
      sortPriceAsc: 'Цена: по возрастанию',
      sortPriceDesc: 'Цена: по убыванию',
      emptyTitle: 'Ничего не найдено',
      emptyDesc: 'Попробуйте изменить параметры поиска или фильтры.',
      resetFilters: 'Сбросить фильтры',
    },
    editorial: {
      eyebrow: 'AURELIA ATELIER',
      title: 'Украшение, созданное по вашему эскизу',
      desc: 'Мечтаете об уникальном помолвочном кольце или фамильной драгоценности? Наши мастера проведут вас от 3D-модели до финальной полировки.',
      cta: 'Получить консультацию',
    },
    modal: {
      purity: 'Проба',
      weight: 'Вес',
      stone: 'Драгоценный камень',
      metal: 'Металл',
      selectSize: 'Выберите размер',
      addBtn: 'Добавить в корзину',
    },
    drawer: {
      cartTitle: 'Ваша корзина',
      wishlistTitle: 'Избранное',
      emptyCart: 'Ваша корзина пока пуста.',
      emptyWishlist: 'В списке избранного пока нет товаров.',
      moveToCart: 'В корзину',
      namePlaceholder: 'Ваше имя',
      phonePlaceholder: 'Ваш телефон (+998...)',
      total: 'Итого:',
      orderTelegram: 'Оформить заказ в Telegram',
      sizeLabel: 'Размер',
    },
    footer: {
      brandDesc:
        'AURELIA — ювелирный дом, объединяющий архитектурную чистоту линий и классическое ювелирное искусство.',
      collectionsTitle: 'Коллекции',
      boutiqueTitle: 'Бутик в Ташкенте',
      address: 'г. Ташкент, проспект Амира Темура, 108',
      newsletterTitle: 'Закрытые показы',
      newsletterDesc: 'Узнавайте первыми о новых коллекциях и персональных приглашениях.',
      emailPlaceholder: 'Ваш Email',
      subscribeBtn: 'Подписаться',
      subscribedMsg: 'Спасибо! Вы успешно подписались на клуб AURELIA.',
      rights: 'Все права защищены.',
    },
  },
  en: {
    nav: {
      catalog: 'Catalog',
      rings: 'Rings',
      necklaces: 'Necklaces',
      earrings: 'Earrings',
      bracelets: 'Bracelets',
      watches: 'Watches',
      atelier: 'Atelier',
    },
    categories: {
      all: 'All Pieces',
      rings: 'Rings',
      necklaces: 'Necklaces',
      earrings: 'Earrings',
      bracelets: 'Bracelets',
      watches: 'Watches',
    },
    searchPlaceholder: 'Search rings, diamonds, 750 gold...',
    clear: 'Clear',
    newBadge: 'New',
    addToBag: 'Add to Bag',
    quickView: 'Quick View',
    wishlistLabel: 'Add to wishlist',
    standardSize: 'Standard',
    hero: {
      eyebrow: 'AURELIA HAUTE JOAILLERIE · 2026',
      titleStart: 'Timeless grace and ',
      titleAccent: 'pure radiance',
      titleEnd: ' of fine gems',
      desc: 'Every AURELIA creation is handcrafted from hallmarked 585 & 750 gold paired with natural GIA-certified diamonds.',
      exploreBtn: 'Explore Collection',
      atelierBtn: 'Bespoke Order',
      stat1Val: '750 / 585',
      stat1Label: 'Hallmarked Gold',
      stat2Val: 'GIA',
      stat2Label: 'Certified Diamonds',
      stat3Val: '100%',
      stat3Label: 'Handcrafted',
      badgeTop: 'Signature Piece',
      badgeTitle: 'Solitaire Royale 1.2 ct',
    },
    trust: [
      { title: 'Official Hallmark', desc: 'Guaranteed 585, 750 gold & 925 silver' },
      { title: 'GIA Certified Gems', desc: 'Natural diamonds, emeralds & rubies' },
      { title: 'Insured Courier Delivery', desc: 'Within 2 hours across Tashkent' },
      { title: 'Lifetime Care Warranty', desc: 'Complimentary ultrasonic cleaning & polishing' },
    ],
    catalog: {
      eyebrow: 'CURATED CREATIONS',
      title: 'Fine Jewelry Collection',
      desc: 'Sculpted pieces crafted for effortless daily elegance and milestone celebrations.',
      allPurities: 'All Purities',
      sortFeatured: 'Featured',
      sortPriceAsc: 'Price: Low to High',
      sortPriceDesc: 'Price: High to Low',
      emptyTitle: 'No pieces found',
      emptyDesc: 'Try adjusting your search query or active filters.',
      resetFilters: 'Reset Filters',
    },
    editorial: {
      eyebrow: 'AURELIA ATELIER',
      title: 'Bespoke jewelry crafted around your story',
      desc: 'Envisioning a one-of-a-kind engagement ring or heirloom piece? Our master jewelers guide you from 3D architectural sketches to final setting.',
      cta: 'Book Consultation',
    },
    modal: {
      purity: 'Purity',
      weight: 'Weight',
      stone: 'Gemstone',
      metal: 'Metal',
      selectSize: 'Select Size',
      addBtn: 'Add to Bag',
    },
    drawer: {
      cartTitle: 'Your Shopping Bag',
      wishlistTitle: 'Saved Pieces',
      emptyCart: 'Your shopping bag is currently empty.',
      emptyWishlist: 'You have not saved any pieces yet.',
      moveToCart: 'Move to Bag',
      namePlaceholder: 'Your Name',
      phonePlaceholder: 'Phone Number (+998...)',
      total: 'Total:',
      orderTelegram: 'Order via Telegram',
      sizeLabel: 'Size',
    },
    footer: {
      brandDesc:
        'AURELIA is a contemporary fine jewelry house uniting architectural clarity with timeless goldsmithing.',
      collectionsTitle: 'Collections',
      boutiqueTitle: 'Tashkent Boutique',
      address: '108 Amir Temur Avenue, Tashkent',
      newsletterTitle: 'Private Previews',
      newsletterDesc: 'Receive early access to new collections and private salon invitations.',
      emailPlaceholder: 'Your Email',
      subscribeBtn: 'Join',
      subscribedMsg: 'Thank you! You have joined the AURELIA private list.',
      rights: 'All rights reserved.',
    },
  },
};

const JEWELRY_PRODUCTS = [
  {
    id: 1,
    category: 'rings',
    purity: '750',
    weight: '4.2',
    priceUzs: 18500000,
    isNew: true,
    sizes: ['16', '16.5', '17', '17.5', '18'],
    name: {
      uz: 'Solitaire Royale Brilyant Uzuk',
      ru: 'Кольцо Solitaire Royale с бриллиантом',
      en: 'Solitaire Royale Diamond Ring',
    },
    stone: {
      uz: 'Tabiiy brilyant 0.85 ct (GIA)',
      ru: 'Природный бриллиант 0.85 ct (GIA)',
      en: 'Natural Diamond 0.85 ct (GIA)',
    },
    metal: {
      uz: 'Oq oltin 750 proba',
      ru: 'Белое золото 750 пробы',
      en: '18K White Gold (750)',
    },
    image:
      'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=900&q=85',
  },
  {
    id: 2,
    category: 'necklaces',
    purity: '750',
    weight: '6.8',
    priceUzs: 14200000,
    isNew: true,
    sizes: ['40 cm', '42 cm', '45 cm'],
    name: {
      uz: 'Lumière Oltin Marjon',
      ru: 'Золотое колье Lumière',
      en: 'Lumière Gold Pendant Necklace',
    },
    stone: {
      uz: 'Mikro-pave brilyantlar 0.35 ct',
      ru: 'Бриллианты микро-паве 0.35 ct',
      en: 'Micro-Pavé Diamonds 0.35 ct',
    },
    metal: {
      uz: 'Sariq oltin 750 proba',
      ru: 'Жёлтое золото 750 пробы',
      en: '18K Yellow Gold (750)',
    },
    image:
      'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=900&q=85',
  },
  {
    id: 3,
    category: 'earrings',
    purity: '585',
    weight: '5.1',
    priceUzs: 9800000,
    isNew: false,
    sizes: ['Standart'],
    name: {
      uz: 'Étoile Pushti Oltin Sirg‘alar',
      ru: 'Серьги Étoile из розового золота',
      en: 'Étoile Rose Gold Drop Earrings',
    },
    stone: {
      uz: 'Tabiiy brilyant 0.40 ct',
      ru: 'Природный бриллиант 0.40 ct',
      en: 'Natural Diamond 0.40 ct',
    },
    metal: {
      uz: 'Pushti oltin 585 proba',
      ru: 'Розовое золото 585 пробы',
      en: '14K Rose Gold (585)',
    },
    image:
      'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=900&q=85',
  },
  {
    id: 4,
    category: 'bracelets',
    purity: '750',
    weight: '11.4',
    priceUzs: 24900000,
    isNew: true,
    sizes: ['16 cm', '17 cm', '18 cm'],
    name: {
      uz: 'Seraphina Tennis Bilaguzuk',
      ru: 'Теннисный браслет Seraphina',
      en: 'Seraphina Diamond Tennis Bracelet',
    },
    stone: {
      uz: 'Brilyant yo‘lak 1.50 ct',
      ru: 'Дорожка бриллиантов 1.50 ct',
      en: 'Diamond Line 1.50 ct',
    },
    metal: {
      uz: 'Oq oltin 750 proba',
      ru: 'Белое золото 750 пробы',
      en: '18K White Gold (750)',
    },
    image:
      'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=900&q=85',
  },
  {
    id: 5,
    category: 'rings',
    purity: '750',
    weight: '5.4',
    priceUzs: 21400000,
    isNew: false,
    sizes: ['16', '17', '17.5', '18'],
    name: {
      uz: 'Verdant Zumrad Uzuk',
      ru: 'Кольцо Verdant с изумрудом',
      en: 'Verdant Colombian Emerald Ring',
    },
    stone: {
      uz: 'Kolumbiya zumradi 1.10 ct va brilyantlar',
      ru: 'Колумбийский изумруд 1.10 ct и бриллианты',
      en: 'Colombian Emerald 1.10 ct & Diamonds',
    },
    metal: {
      uz: 'Sariq oltin 750 proba',
      ru: 'Жёлтое золото 750 пробы',
      en: '18K Yellow Gold (750)',
    },
    image:
      'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&w=900&q=85',
  },
  {
    id: 6,
    category: 'watches',
    purity: '750',
    weight: '48.0',
    priceUzs: 46500000,
    isNew: true,
    sizes: ['28 mm', '32 mm'],
    name: {
      uz: 'Aurelia Geneve Oltin Soat',
      ru: 'Золотые часы Aurelia Genève',
      en: 'Aurelia Genève Gold Dress Watch',
    },
    stone: {
      uz: 'Sapfir shisha va 12 ta brilyant indeks',
      ru: 'Сапфировое стекло и 12 бриллиантовых меток',
      en: 'Sapphire Crystal & 12 Diamond Markers',
    },
    metal: {
      uz: 'Sariq oltin 750 proba · Shveysariya mexanizmi',
      ru: 'Жёлтое золото 750 пробы · Швейцарский механизм',
      en: '18K Yellow Gold · Swiss Movement',
    },
    image:
      'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&w=900&q=85',
  },
  {
    id: 7,
    category: 'necklaces',
    purity: '925',
    weight: '9.2',
    priceUzs: 3450000,
    isNew: false,
    sizes: ['42 cm', '45 cm'],
    name: {
      uz: 'Celeste Marvarid Marjon',
      ru: 'Жемчужное колье Celeste',
      en: 'Celeste Freshwater Pearl Necklace',
    },
    stone: {
      uz: 'Tabiiy Akoya marvaridi',
      ru: 'Натуральный жемчуг Акойя',
      en: 'Natural Akoya Pearls',
    },
    metal: {
      uz: 'Rodiy qoplamali 925 kumush',
      ru: 'Серебро 925 пробы с родиевым покрытием',
      en: 'Rhodium-Plated 925 Sterling Silver',
    },
    image:
      'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=900&q=85',
  },
  {
    id: 8,
    category: 'earrings',
    purity: '585',
    weight: '4.6',
    priceUzs: 8600000,
    isNew: false,
    sizes: ['Standart'],
    name: {
      uz: 'Sculptura Halqa Sirg‘alar',
      ru: 'Серьги-кольца Sculptura',
      en: 'Sculptura Architectural Hoop Earrings',
    },
    stone: {
      uz: 'Toshsiz sof jilo',
      ru: 'Зеркальная полировка без камней',
      en: 'Mirror-Polished Solid Gold',
    },
    metal: {
      uz: 'Sariq oltin 585 proba',
      ru: 'Жёлтое золото 585 пробы',
      en: '14K Yellow Gold (585)',
    },
    image:
      'https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&w=900&q=85',
  },
];

function App() {
  const [lang, setLang] = useState('uz');
  const [theme, setTheme] = useState('light');
  const [activeCategory, setActiveCategory] = useState('all');
  const [purityFilter, setPurityFilter] = useState('all');
  const [sortBy, setSortBy] = useState('featured');
  const [searchQuery, setSearchQuery] = useState('');

  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([1, 4]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [selectedSize, setSelectedSize] = useState('');
  const [cartOpen, setCartOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);

  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');

  const t = TRANSLATIONS[lang];

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const formatPrice = (price) => {
    return `${price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ')} so'm`;
  };

  const filteredProducts = useMemo(() => {
    let list = [...JEWELRY_PRODUCTS];

    if (activeCategory !== 'all') {
      list = list.filter((item) => item.category === activeCategory);
    }

    if (purityFilter !== 'all') {
      list = list.filter((item) => item.purity === purityFilter);
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter(
        (item) =>
          item.name[lang].toLowerCase().includes(q) ||
          item.stone[lang].toLowerCase().includes(q) ||
          item.purity.includes(q)
      );
    }

    if (sortBy === 'price-asc') {
      list.sort((a, b) => a.priceUzs - b.priceUzs);
    } else if (sortBy === 'price-desc') {
      list.sort((a, b) => b.priceUzs - a.priceUzs);
    }

    return list;
  }, [activeCategory, purityFilter, searchQuery, sortBy, lang]);

  const handleOpenQuickView = (product) => {
    setSelectedProduct(product);
    setSelectedSize(product.sizes?.[0] || t.standardSize);
  };

  const handleAddToCart = (product, size) => {
    const chosenSize = size || product.sizes?.[0] || t.standardSize;
    setCart((prev) => {
      const existingIndex = prev.findIndex(
        (item) => item.id === product.id && item.size === chosenSize
      );
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex].qty += 1;
        return updated;
      }
      return [...prev, { ...product, size: chosenSize, qty: 1 }];
    });
    setSelectedProduct(null);
    setCartOpen(true);
  };

  const updateCartQty = (id, size, delta) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id && item.size === size
            ? { ...item, qty: Math.max(0, item.qty + delta) }
            : item
        )
        .filter((item) => item.qty > 0)
    );
  };

  const toggleWishlist = (productId) => {
    setWishlist((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  };

  const cartTotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.priceUzs * item.qty, 0),
    [cart]
  );

  const totalCartItems = useMemo(
    () => cart.reduce((sum, item) => sum + item.qty, 0),
    [cart]
  );

  const handleTelegramCheckout = (e) => {
    e.preventDefault();
    if (cart.length === 0) return;

    const lines = cart.map(
      (item, idx) =>
        `${idx + 1}. ${item.name[lang]} (${item.purity} proba, ${item.size}) x${item.qty} — ${formatPrice(
          item.priceUzs * item.qty
        )}`
    );

    const message = [
      `✨ AURELIA FINE JEWELRY — Yangi buyurtma`,
      ``,
      `👤 Mijoz: ${customerName || 'Ko‘rsatilmagan'}`,
      `📞 Telefon: ${customerPhone || 'Ko‘rsatilmagan'}`,
      ``,
      `💎 Buyurtma tarkibi:`,
      ...lines,
      ``,
      `💰 Jami: ${formatPrice(cartTotal)}`,
    ].join('\n');

    const url = `https://t.me/${TELEGRAM_USERNAME}?text=${encodeURIComponent(
      message
    )}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const wishlistedProducts = JEWELRY_PRODUCTS.filter((p) =>
    wishlist.includes(p.id)
  );

  return (
    <div id="top">
      <Header
        lang={lang}
        setLang={setLang}
        theme={theme}
        toggleTheme={toggleTheme}
        cartCount={totalCartItems}
        wishlistCount={wishlist.length}
        onOpenCart={() => setCartOpen(true)}
        onOpenWishlist={() => setWishlistOpen(true)}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        activeCategory={activeCategory}
        onSelectCategory={setActiveCategory}
        t={t}
      />

      {/* HERO SECTION */}
      <section className="hero-section">
        <div className="container hero-grid">
          <motion.div
            className="hero-content"
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="eyebrow">{t.hero.eyebrow}</span>
            <h1 className="hero-title">
              {t.hero.titleStart}
              <span>{t.hero.titleAccent}</span>
              {t.hero.titleEnd}
            </h1>
            <p className="hero-description">{t.hero.desc}</p>

            <div className="hero-actions">
              <a href="#catalog" className="btn-primary">
                <span>{t.hero.exploreBtn}</span>
                <ArrowRight size={16} />
              </a>
              <a href="#atelier" className="btn-outline">
                {t.hero.atelierBtn}
              </a>
            </div>

            <div className="hero-stats">
              <div className="hero-stat-item">
                <h4>{t.hero.stat1Val}</h4>
                <p>{t.hero.stat1Label}</p>
              </div>
              <div className="hero-stat-item">
                <h4>{t.hero.stat2Val}</h4>
                <p>{t.hero.stat2Label}</p>
              </div>
              <div className="hero-stat-item">
                <h4>{t.hero.stat3Val}</h4>
                <p>{t.hero.stat3Label}</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="hero-media"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.85, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="hero-image-frame">
              <img
                src="https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=1100&q=85"
                alt="Aurelia High Jewelry"
              />
            </div>
            <motion.div
              className="hero-floating-badge"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              <span>{t.hero.badgeTop}</span>
              <strong>{t.hero.badgeTitle}</strong>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* TRUST & GUARANTEES BAR */}
      <section className="trust-bar">
        <div className="container trust-grid">
          {[ShieldCheck, Award, Truck, Sparkles].map((IconComponent, idx) => (
            <div className="trust-item" key={idx}>
              <div className="trust-icon">
                <IconComponent size={20} strokeWidth={1.5} />
              </div>
              <div className="trust-text">
                <h5>{t.trust[idx].title}</h5>
                <p>{t.trust[idx].desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CATALOG SECTION */}
      <section className="catalog-section" id="catalog">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">{t.catalog.eyebrow}</span>
            <h2>{t.catalog.title}</h2>
            <p>{t.catalog.desc}</p>
          </div>

          <div className="catalog-toolbar">
            <div className="category-tabs">
              {Object.keys(t.categories).map((catKey) => (
                <button
                  key={catKey}
                  type="button"
                  className={`category-tab ${
                    activeCategory === catKey ? 'active' : ''
                  }`}
                  onClick={() => setActiveCategory(catKey)}
                >
                  {t.categories[catKey]}
                </button>
              ))}
            </div>

            <div className="toolbar-controls">
              <select
                className="filter-select"
                value={purityFilter}
                onChange={(e) => setPurityFilter(e.target.value)}
                aria-label="Filter by purity"
              >
                <option value="all">{t.catalog.allPurities}</option>
                <option value="750">750 Gold (18K)</option>
                <option value="585">585 Gold (14K)</option>
                <option value="925">925 Silver</option>
              </select>

              <select
                className="filter-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                aria-label="Sort products"
              >
                <option value="featured">{t.catalog.sortFeatured}</option>
                <option value="price-asc">{t.catalog.sortPriceAsc}</option>
                <option value="price-desc">{t.catalog.sortPriceDesc}</option>
              </select>
            </div>
          </div>

          {filteredProducts.length > 0 ? (
            <div className="products-grid">
              {filteredProducts.map((product, index) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  index={index}
                  lang={lang}
                  t={t}
                  isWishlisted={wishlist.includes(product.id)}
                  onToggleWishlist={toggleWishlist}
                  onQuickView={handleOpenQuickView}
                  onAddToCart={handleAddToCart}
                  formatPrice={formatPrice}
                />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <h3>{t.catalog.emptyTitle}</h3>
              <p>{t.catalog.emptyDesc}</p>
              <button
                type="button"
                className="btn-outline"
                onClick={() => {
                  setActiveCategory('all');
                  setPurityFilter('all');
                  setSearchQuery('');
                }}
              >
                {t.catalog.resetFilters}
              </button>
            </div>
          )}
        </div>
      </section>

      {/* BESPOKE ATELIER SECTION */}
      <section className="editorial-section">
        <div className="container editorial-grid">
          <motion.div
            className="editorial-image"
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65 }}
          >
            <img
              src="https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&w=1100&q=85"
              alt="Aurelia Bespoke Craftsmanship"
            />
          </motion.div>

          <motion.div
            className="editorial-content"
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65 }}
          >
            <span className="eyebrow">{t.editorial.eyebrow}</span>
            <h3>{t.editorial.title}</h3>
            <p>{t.editorial.desc}</p>
            <a
              href={`https://t.me/${TELEGRAM_USERNAME}`}
              target="_blank"
              rel="noreferrer"
              className="btn-primary"
            >
              <span>{t.editorial.cta}</span>
              <Send size={15} />
            </a>
          </motion.div>
        </div>
      </section>

      <Footer lang={lang} t={t} onSelectCategory={setActiveCategory} />

      {/* QUICK VIEW MODAL */}
      <AnimatePresence>
        {selectedProduct && (
          <motion.div
            className="backdrop-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProduct(null)}
          >
            <motion.div
              className="quick-view-modal"
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 16 }}
              transition={{ duration: 0.3 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                className="modal-close-btn"
                onClick={() => setSelectedProduct(null)}
                aria-label="Close"
              >
                <X size={18} />
              </button>

              <div className="modal-image-box">
                <img
                  src={selectedProduct.image}
                  alt={selectedProduct.name[lang]}
                />
              </div>

              <div className="modal-details">
                <div>
                  <span className="eyebrow">
                    {t.categories[selectedProduct.category]}
                  </span>
                  <h2 className="modal-title">{selectedProduct.name[lang]}</h2>
                  <p className="modal-price">
                    {formatPrice(selectedProduct.priceUzs)}
                  </p>
                </div>

                <div className="modal-specs">
                  <div className="spec-row">
                    <span>{t.modal.purity}</span>
                    <strong>{selectedProduct.purity}</strong>
                  </div>
                  <div className="spec-row">
                    <span>{t.modal.weight}</span>
                    <strong>{selectedProduct.weight} g</strong>
                  </div>
                  <div className="spec-row">
                    <span>{t.modal.stone}</span>
                    <strong>{selectedProduct.stone[lang]}</strong>
                  </div>
                  <div className="spec-row">
                    <span>{t.modal.metal}</span>
                    <strong>{selectedProduct.metal[lang]}</strong>
                  </div>
                </div>

                {selectedProduct.sizes && (
                  <div>
                    <span
                      style={{
                        fontSize: '12px',
                        textTransform: 'uppercase',
                        letterSpacing: '0.1em',
                        color: 'var(--text-muted)',
                      }}
                    >
                      {t.modal.selectSize}
                    </span>
                    <div className="size-selector">
                      {selectedProduct.sizes.map((sz) => (
                        <button
                          key={sz}
                          type="button"
                          className={`size-chip ${
                            selectedSize === sz ? 'active' : ''
                          }`}
                          onClick={() => setSelectedSize(sz)}
                        >
                          {sz}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                <button
                  type="button"
                  className="btn-primary"
                  style={{ width: '100%' }}
                  onClick={() => handleAddToCart(selectedProduct, selectedSize)}
                >
                  <ShoppingBag size={16} />
                  <span>{t.modal.addBtn}</span>
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* SHOPPING CART DRAWER */}
      <AnimatePresence>
        {cartOpen && (
          <motion.div
            className="backdrop-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setCartOpen(false)}
          >
            <motion.aside
              className="drawer-container"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.35 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="drawer-header">
                <h3>{t.drawer.cartTitle}</h3>
                <button
                  type="button"
                  onClick={() => setCartOpen(false)}
                  aria-label="Close bag"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="drawer-body">
                {cart.length === 0 ? (
                  <p style={{ color: 'var(--text-secondary)', marginTop: '20px' }}>
                    {t.drawer.emptyCart}
                  </p>
                ) : (
                  cart.map((item) => (
                    <div className="cart-item" key={`${item.id}-${item.size}`}>
                      <img
                        src={item.image}
                        alt={item.name[lang]}
                        className="cart-item-img"
                      />
                      <div className="cart-item-info">
                        <div>
                          <h4 className="cart-item-title">{item.name[lang]}</h4>
                          <p className="cart-item-meta">
                            {item.purity} · {t.drawer.sizeLabel}: {item.size}
                          </p>
                          <p
                            style={{
                              fontSize: '13px',
                              fontWeight: 600,
                              marginTop: '4px',
                            }}
                          >
                            {formatPrice(item.priceUzs * item.qty)}
                          </p>
                        </div>

                        <div className="cart-item-bottom">
                          <div className="qty-box">
                            <button
                              type="button"
                              className="qty-btn"
                              onClick={() =>
                                updateCartQty(item.id, item.size, -1)
                              }
                            >
                              <Minus size={12} />
                            </button>
                            <span className="qty-val">{item.qty}</span>
                            <button
                              type="button"
                              className="qty-btn"
                              onClick={() =>
                                updateCartQty(item.id, item.size, 1)
                              }
                            >
                              <Plus size={12} />
                            </button>
                          </div>

                          <button
                            type="button"
                            onClick={() =>
                              updateCartQty(item.id, item.size, -item.qty)
                            }
                            style={{ color: 'var(--text-muted)' }}
                            aria-label="Remove"
                          >
                            <Trash2 size={15} />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {cart.length > 0 && (
                <form className="drawer-footer" onSubmit={handleTelegramCheckout}>
                  <div className="checkout-inputs">
                    <input
                      type="text"
                      required
                      className="checkout-input"
                      placeholder={t.drawer.namePlaceholder}
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                    />
                    <input
                      type="tel"
                      required
                      className="checkout-input"
                      placeholder={t.drawer.phonePlaceholder}
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                    />
                  </div>

                  <div className="total-row">
                    <span>{t.drawer.total}</span>
                    <span style={{ color: 'var(--accent-gold)' }}>
                      {formatPrice(cartTotal)}
                    </span>
                  </div>

                  <button
                    type="submit"
                    className="btn-primary"
                    style={{ width: '100%' }}
                  >
                    <Send size={15} />
                    <span>{t.drawer.orderTelegram}</span>
                  </button>
                </form>
              )}
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>

      {/* WISHLIST DRAWER */}
      <AnimatePresence>
        {wishlistOpen && (
          <motion.div
            className="backdrop-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setWishlistOpen(false)}
          >
            <motion.aside
              className="drawer-container"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.35 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="drawer-header">
                <h3>{t.drawer.wishlistTitle}</h3>
                <button
                  type="button"
                  onClick={() => setWishlistOpen(false)}
                  aria-label="Close wishlist"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="drawer-body">
                {wishlistedProducts.length === 0 ? (
                  <p style={{ color: 'var(--text-secondary)', marginTop: '20px' }}>
                    {t.drawer.emptyWishlist}
                  </p>
                ) : (
                  wishlistedProducts.map((item) => (
                    <div className="cart-item" key={item.id}>
                      <img
                        src={item.image}
                        alt={item.name[lang]}
                        className="cart-item-img"
                      />
                      <div className="cart-item-info">
                        <div>
                          <h4 className="cart-item-title">{item.name[lang]}</h4>
                          <p className="cart-item-meta">
                            {item.purity} · {item.weight} g
                          </p>
                          <p
                            style={{
                              fontSize: '13px',
                              fontWeight: 600,
                              marginTop: '4px',
                            }}
                          >
                            {formatPrice(item.priceUzs)}
                          </p>
                        </div>

                        <div className="cart-item-bottom">
                          <button
                            type="button"
                            className="btn-outline"
                            style={{ padding: '7px 14px', fontSize: '11px' }}
                            onClick={() => {
                              setWishlistOpen(false);
                              handleAddToCart(item);
                            }}
                          >
                            {t.drawer.moveToCart}
                          </button>
                          <button
                            type="button"
                            onClick={() => toggleWishlist(item.id)}
                            style={{ color: 'var(--accent-gold)' }}
                            aria-label="Remove from wishlist"
                          >
                            <Heart size={16} fill="var(--accent-gold)" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;