/**
 * Clean Slate Café — Vanilla JavaScript (Zero frameworks, zero API keys, Netlify-ready)
 *
 * Edit CAFE_CONFIG, MENU_ITEMS, and GALLERY_ITEMS below anytime to update
 * dishes, prices, WhatsApp details, opening hours, or gallery photos.
 */

// ---------------------------------------------------------------------------
// 1. Editable Café Configuration
// ---------------------------------------------------------------------------
const CAFE_CONFIG = {
  whatsappNumber: '916361922379',
  whatsappMessage: "Hi, I'd like to book a table",
  openHourIST: 11,  // 11:00 AM
  closeHourIST: 21, // 9:00 PM
};

// ---------------------------------------------------------------------------
// 2. Menu Data (Real items & approx. prices from public listings — editable)
//    Source note: Swiggy, magicpin & Justdial listings for Malleshwaram West.
// ---------------------------------------------------------------------------
const MENU_CATEGORIES = [
  'All',
  'Maggi & Bites',
  'Burgers',
  'Pasta',
  'Pizzas',
  'Sandwiches',
  'Shakes & Drinks',
];

const MENU_ITEMS = [
  // Maggi & Bites
  {
    category: 'Maggi & Bites',
    name: 'Maggi Ke Pakora',
    price: 240,
    tag: 'House favourite · Veg',
    description: 'Crispy Maggi noodle fritters — the café’s signature sharable starter.',
  },
  {
    category: 'Maggi & Bites',
    name: 'Mumma’s Maggi',
    price: 180,
    tag: 'Veg',
    description: 'Comforting home-style masala Maggi cooked warm to order.',
  },
  {
    category: 'Maggi & Bites',
    name: 'Cheese Corn Poppers',
    price: 240,
    tag: 'Veg',
    description: 'Golden crisp bites stuffed with sweet corn and melted cheese.',
  },
  {
    category: 'Maggi & Bites',
    name: 'Chilly Cheese Toast',
    price: 240,
    tag: 'Veg',
    description: 'Toasted bread loaded with melted cheese and green chillies.',
  },
  {
    category: 'Maggi & Bites',
    name: 'Cheese Garlic Bread',
    price: 240,
    tag: 'Veg',
    description: 'Warm garlic-buttered slices topped generously with baked cheese.',
  },
  {
    category: 'Maggi & Bites',
    name: 'Nachos With Salsa',
    price: 160,
    tag: 'Veg',
    description: 'Crunchy tortilla chips served with tangy house salsa.',
  },
  {
    category: 'Maggi & Bites',
    name: 'Honey Chilly Paneer',
    price: 200,
    tag: 'Popular · Veg',
    description: 'Crisp paneer tossed in a sweet-and-spicy honey chilli glaze.',
  },

  // Burgers
  {
    category: 'Burgers',
    name: 'Classic Veg Patty Burger',
    price: 280,
    tag: 'Veg',
    description: 'House-spiced vegetable patty layered with crisp toppings and sauce.',
  },
  {
    category: 'Burgers',
    name: 'Mushy Mushroom Potato Burger',
    price: 300,
    tag: 'House favourite · Veg',
    description: 'Savory mushroom and potato patty — a Malleshwaram favourite.',
  },

  // Pasta
  {
    category: 'Pasta',
    name: 'Penne Cilantro Pesto / Mixed Sauce',
    price: 260,
    tag: 'Veg',
    description: 'Al dente penne tossed in fresh cilantro pesto or balanced mixed sauce.',
  },
  {
    category: 'Pasta',
    name: 'Mac And Cheese',
    price: 330,
    tag: 'House favourite · Veg',
    description: 'Rich, creamy baked macaroni folded with generous melted cheese.',
  },
  {
    category: 'Pasta',
    name: 'Penne Arrabbiata Pasta',
    price: 350,
    tag: 'Veg',
    description: 'Classic spicy tomato and garlic penne finished with herbs.',
  },

  // Pizzas
  {
    category: 'Pizzas',
    name: 'Creamy Mushroom Pizza',
    price: 360,
    tag: 'Veg',
    description: 'Creamy white base topped with sautéed mushrooms and cheese.',
  },
  {
    category: 'Pizzas',
    name: 'Paneer Pizza',
    price: 400,
    tag: 'Veg',
    description: 'Spiced paneer chunks over tomato sauce and melted mozzarella.',
  },
  {
    category: 'Pizzas',
    name: 'Roasted Veggies Pizza',
    price: 400,
    tag: 'Veg',
    description: 'Loaded oven-roasted seasonal vegetables on a crisp crust.',
  },
  {
    category: 'Pizzas',
    name: 'Spinach Corn Pizza',
    price: 400,
    tag: 'Veg',
    description: 'Fresh spinach and sweet corn paired with bubbling cheese.',
  },

  // Sandwiches
  {
    category: 'Sandwiches',
    name: 'Whole Lotta Veggie Sandwich',
    price: 200,
    tag: 'Veg',
    description: 'Crisp layered vegetable sandwich built for easy afternoon snacking.',
  },
  {
    category: 'Sandwiches',
    name: 'Chatpata Paneer Sandwich',
    price: 240,
    tag: 'Veg',
    description: 'Tangy masala-spiced paneer toasted between golden bread slices.',
  },
  {
    category: 'Sandwiches',
    name: 'Pasta Sandwich',
    price: 240,
    tag: 'Veg',
    description: 'Comforting creamy pasta tucked inside toasted sandwich bread.',
  },
  {
    category: 'Sandwiches',
    name: 'Bombay Grilled Sandwich',
    price: 280,
    tag: 'Veg',
    description: 'Classic street-style chutney, veggies, and spiced potato grilled crisp.',
  },

  // Shakes & Drinks
  {
    category: 'Shakes & Drinks',
    name: 'Classic Cold Coffee',
    price: 290,
    tag: 'House favourite · Veg',
    description: 'Chilled blended cold coffee topped smooth and creamy.',
  },
  {
    category: 'Shakes & Drinks',
    name: 'Snickers Shake',
    price: 300,
    tag: 'Veg',
    description: 'Thick peanut-chocolate milkshake inspired by the classic bar.',
  },
  {
    category: 'Shakes & Drinks',
    name: 'Ferrero Rocher Shake',
    price: 320,
    tag: 'Veg',
    description: 'Rich hazelnut-chocolate shake blended thick and indulgent.',
  },
];

// ---------------------------------------------------------------------------
// 3. Photo Gallery Items (replace with your own photos anytime)
// ---------------------------------------------------------------------------
const GALLERY_ITEMS = [
  {
    src: '/src/assets/images/hero_cafe_interior_1797653644203.jpg',
    alt: 'Warm sunlit interior of Clean Slate Café with wooden bookshelves and cane chairs',
    caption: 'Afternoon light across the bookshelf wall',
  },
  {
    src: '/src/assets/images/dish_maggi_pakoras_1797653642506.jpg',
    alt: 'Crispy golden Maggi noodle pakoras served with mint-coriander and tomato dips',
    caption: 'House-favourite Maggi Ke Pakora',
  },
  {
    src: '/src/assets/images/dish_cafe_burger_1797653644103.jpg',
    alt: 'Toasted brioche burger with melted cheddar and spiced skin-on fries',
    caption: 'Loaded burger with spiced fries',
  },
  {
    src: '/src/assets/images/dish_creamy_pasta_1797653643618.jpg',
    alt: 'Creamy pasta bowl served with toasted garlic bread',
    caption: 'Creamy pasta & garlic toast',
  },
  {
    src: '/src/assets/images/vibe_board_games_1797653643662.jpg',
    alt: 'Board game spread on a wooden café table with iced coffee',
    caption: 'Long board game afternoons over iced coffee',
  },
  {
    src: '/src/assets/images/vibe_book_nook_1797653646224.jpg',
    alt: 'Quiet paperback reading corner beside a window',
    caption: 'Quiet reading corner by the window',
  },
];

// ---------------------------------------------------------------------------
// 4. WhatsApp Links Setup
// ---------------------------------------------------------------------------
function initWhatsAppLinks() {
  const encodedMsg = encodeURIComponent(CAFE_CONFIG.whatsappMessage);
  const href = `https://wa.me/${CAFE_CONFIG.whatsappNumber}?text=${encodedMsg}`;
  document.querySelectorAll('[data-whatsapp-link]').forEach((anchor) => {
    anchor.setAttribute('href', href);
  });
}

// ---------------------------------------------------------------------------
// 5. Mobile Navigation Drawer
// ---------------------------------------------------------------------------
function initMobileNav() {
  const toggle = document.getElementById('menu-toggle');
  const drawer = document.getElementById('mobile-drawer');
  if (!toggle || !drawer) return;

  function setDrawerOpen(open) {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
    drawer.hidden = !open;
  }

  toggle.addEventListener('click', () => {
    const isOpen = toggle.getAttribute('aria-expanded') === 'true';
    setDrawerOpen(!isOpen);
  });

  drawer.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setDrawerOpen(false));
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
      setDrawerOpen(false);
      toggle.focus();
    }
  });
}

// ---------------------------------------------------------------------------
// 6. Interactive Menu Tabs & Rendering
// ---------------------------------------------------------------------------
function initMenu() {
  const tabsEl = document.getElementById('menu-tabs');
  const listEl = document.getElementById('menu-list');
  if (!tabsEl || !listEl) return;

  let activeCategory = 'All';

  function renderTabs() {
    tabsEl.innerHTML = '';
    MENU_CATEGORIES.forEach((category) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `menu-tab${category === activeCategory ? ' is-active' : ''}`;
      btn.setAttribute('role', 'tab');
      btn.setAttribute('aria-selected', String(category === activeCategory));
      btn.textContent = category;
      btn.addEventListener('click', () => {
        activeCategory = category;
        renderTabs();
        renderItems();
      });
      tabsEl.appendChild(btn);
    });
  }

  function renderItems() {
    listEl.innerHTML = '';
    const items =
      activeCategory === 'All'
        ? MENU_ITEMS
        : MENU_ITEMS.filter((item) => item.category === activeCategory);

    items.forEach((item) => {
      const article = document.createElement('article');
      article.className = 'menu-item';

      const info = document.createElement('div');
      info.className = 'menu-item-info';

      const name = document.createElement('h3');
      name.className = 'menu-item-name';
      name.textContent = item.name;
      info.appendChild(name);

      if (item.tag) {
        const meta = document.createElement('p');
        meta.className = 'menu-item-meta';
        meta.textContent = activeCategory === 'All' ? `${item.category} · ${item.tag}` : item.tag;
        info.appendChild(meta);
      }

      const desc = document.createElement('p');
      desc.className = 'menu-item-desc';
      desc.textContent = item.description;
      info.appendChild(desc);

      const price = document.createElement('span');
      price.className = 'menu-item-price';
      price.textContent = `₹${item.price}`;

      article.appendChild(info);
      article.appendChild(price);
      listEl.appendChild(article);
    });
  }

  renderTabs();
  renderItems();
}

// ---------------------------------------------------------------------------
// 7. Photo Gallery & Accessible Lightbox
// ---------------------------------------------------------------------------
function initGallery() {
  const grid = document.getElementById('gallery-grid');
  const lightbox = document.getElementById('lightbox');
  const lbImg = document.getElementById('lightbox-img');
  const lbCaption = document.getElementById('lightbox-caption');
  const btnClose = document.getElementById('lightbox-close');
  const btnPrev = document.getElementById('lightbox-prev');
  const btnNext = document.getElementById('lightbox-next');

  if (!grid || !lightbox || !lbImg || !lbCaption || !btnClose || !btnPrev || !btnNext) return;

  let currentIndex = 0;
  let lastTrigger = null;

  function showPhoto(index) {
    currentIndex = (index + GALLERY_ITEMS.length) % GALLERY_ITEMS.length;
    const item = GALLERY_ITEMS[currentIndex];
    lbImg.src = item.src;
    lbImg.alt = item.alt;
    lbCaption.textContent = item.caption;
  }

  function openLightbox(index, triggerEl) {
    lastTrigger = triggerEl;
    showPhoto(index);
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
    btnClose.focus();
  }

  function closeLightbox() {
    lightbox.hidden = true;
    document.body.style.overflow = '';
    if (lastTrigger) {
      lastTrigger.focus();
    }
  }

  grid.innerHTML = '';
  GALLERY_ITEMS.forEach((item, index) => {
    const figure = document.createElement('figure');
    figure.className = 'gallery-card';

    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'gallery-trigger';
    button.setAttribute('aria-label', `Open photo: ${item.caption}`);

    const img = document.createElement('img');
    img.src = item.src;
    img.alt = item.alt;
    img.loading = 'lazy';
    img.referrerPolicy = 'no-referrer';

    button.appendChild(img);
    button.addEventListener('click', () => openLightbox(index, button));

    const caption = document.createElement('figcaption');
    caption.className = 'gallery-caption';
    caption.textContent = item.caption;

    figure.appendChild(button);
    figure.appendChild(caption);
    grid.appendChild(figure);
  });

  btnClose.addEventListener('click', closeLightbox);
  btnPrev.addEventListener('click', () => showPhoto(currentIndex - 1));
  btnNext.addEventListener('click', () => showPhoto(currentIndex + 1));

  lightbox.addEventListener('click', (event) => {
    if (event.target === lightbox) {
      closeLightbox();
    }
  });

  document.addEventListener('keydown', (event) => {
    if (lightbox.hidden) return;
    if (event.key === 'Escape') closeLightbox();
    if (event.key === 'ArrowLeft') showPhoto(currentIndex - 1);
    if (event.key === 'ArrowRight') showPhoto(currentIndex + 1);
  });
}

// ---------------------------------------------------------------------------
// 8. Real IST Open/Closed Indicator & Copyright Year
// ---------------------------------------------------------------------------
function initHoursStatus() {
  const statusEl = document.getElementById('open-status');
  const heroOpenLabel = document.getElementById('hero-open-label');
  const yearEl = document.getElementById('current-year');

  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  if (!statusEl) return;

  try {
    const formatter = new Intl.DateTimeFormat('en-IN', {
      timeZone: 'Asia/Kolkata',
      hour: 'numeric',
      minute: 'numeric',
      hour12: false,
    });
    const parts = formatter.formatToParts(new Date());
    const hour = Number(parts.find((p) => p.type === 'hour')?.value ?? '0');
    const minute = Number(parts.find((p) => p.type === 'minute')?.value ?? '0');
    const totalMinutes = hour * 60 + minute;
    const isOpen =
      totalMinutes >= CAFE_CONFIG.openHourIST * 60 &&
      totalMinutes < CAFE_CONFIG.closeHourIST * 60;

    statusEl.textContent = isOpen
      ? 'Open right now · Closes at 9:00 PM IST'
      : 'Currently closed · Opens at 11:00 AM IST';
    statusEl.classList.toggle('is-closed', !isOpen);

    if (heroOpenLabel) {
      heroOpenLabel.textContent = isOpen
        ? 'Open now · 11 AM – 9 PM'
        : 'Opens 11 AM · Daily till 9 PM';
    }
  } catch {
    statusEl.textContent = 'Open daily · 11:00 AM – 9:00 PM IST';
  }
}

document.addEventListener('DOMContentLoaded', () => {
  initWhatsAppLinks();
  initMobileNav();
  initMenu();
  initGallery();
  initHoursStatus();
});
