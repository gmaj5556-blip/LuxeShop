/* =============================================
   LUXESHOP — MAIN JAVASCRIPT (SPA ROUTER)
   ============================================= */

'use strict';

// ─── PRODUCT DATA ────────────────────────────
const UNSPLASH = 'https://images.unsplash.com';
const products = [
  { id:1,  name:'Silk Floral Wrap Dress',     category:'women',      tag:'sale', img:`${UNSPLASH}/photo-1595777457583-95e059d581b8?w=400&q=80`, price:89.99,  old:149.99, rating:4.8, reviews:234 },
  { id:2,  name:'Premium Leather Tote Bag',   category:'accessories',tag:'new',  img:`${UNSPLASH}/photo-1548036328-c9fa89d128fa?w=400&q=80`, price:124.00, old:168.00, rating:4.9, reviews:187 },
  { id:3,  name:'Classic Chronograph Watch',  category:'accessories',tag:'hot',  img:`images/product_watch.png`,                             price:299.00, old:399.00, rating:4.7, reviews:312 },
  { id:4,  name:'Urban Stride Sneakers',      category:'footwear',   tag:'sale', img:`images/product_sneakers.png`,                          price:119.00, old:179.00, rating:4.6, reviews:421 },
  { id:5,  name:'Linen Blazer — Beige',       category:'men',        tag:'new',  img:`${UNSPLASH}/photo-1507003211169-0a1dd7228f2d?w=400&q=80`, price:194.00, old:0,      rating:4.5, reviews:98  },
  { id:6,  name:'Vintage Sunglasses',         category:'accessories',tag:'',     img:`${UNSPLASH}/photo-1582552938357-32b906df40cb?w=400&q=80`, price:64.00,  old:88.00,  rating:4.4, reviews:156 },
  { id:7,  name:'Cashmere Crewneck Sweater',  category:'women',      tag:'sale', img:`${UNSPLASH}/photo-1434389677669-e08b4cac3105?w=400&q=80`, price:139.00, old:199.00, rating:4.9, reviews:267 },
  { id:8,  name:'Slim Fit Chino Pants',       category:'men',        tag:'',     img:`${UNSPLASH}/photo-1473966968600-fa801b869a1a?w=400&q=80`, price:79.00,  old:109.00, rating:4.3, reviews:143 },
  { id:9,  name:'Floral Midi Skirt',          category:'women',      tag:'new',  img:`images/product_dress.png`,                             price:72.00,  old:0,      rating:4.6, reviews:88  },
  { id:10, name:'Gold Chain Bracelet',        category:'accessories',tag:'hot',  img:`${UNSPLASH}/photo-1573408301185-9519f94a3e5a?w=400&q=80`, price:48.00,  old:72.00,  rating:4.7, reviews:201 },
  { id:11, name:'Canvas Backpack',            category:'accessories',tag:'',     img:`${UNSPLASH}/photo-1553062407-98eeb64c6a62?w=400&q=80`, price:89.00,  old:0,      rating:4.5, reviews:134 },
  { id:12, name:'Running Shoes Pro X',        category:'footwear',   tag:'sale', img:`${UNSPLASH}/photo-1542291026-7eec264c27ff?w=400&q=80`, price:155.00, old:220.00, rating:4.8, reviews:509 },
];

const newArrivals = [
  { id:101, name:'Off-Shoulder Maxi Dress',  category:'women',      tag:'new', img:`${UNSPLASH}/photo-1515372039744-b8f02a3ae446?w=400&q=80`, price:98.00,  old:0,      rating:4.7, reviews:45 },
  { id:102, name:'Tailored Suit Jacket',      category:'men',        tag:'new', img:`${UNSPLASH}/photo-1583743814966-8936f5b7be1a?w=400&q=80`, price:249.00, old:0,      rating:4.8, reviews:32 },
  { id:103, name:'Pearl Drop Earrings',       category:'accessories',tag:'new', img:`${UNSPLASH}/photo-1617038220319-276d3cfab638?w=400&q=80`, price:38.00,  old:0,      rating:4.9, reviews:78 },
  { id:104, name:'Platform Boots — Black',   category:'footwear',   tag:'hot', img:`${UNSPLASH}/photo-1543163521-1bf539c55dd2?w=400&q=80`, price:162.00, old:210.00, rating:4.6, reviews:91 },
];

const bestSellers = [
  { id:201, name:'Silk Floral Wrap Dress',    category:'women',      img:`${UNSPLASH}/photo-1595777457583-95e059d581b8?w=400&q=80`, price:89.99,  rating:4.8, reviews:234, desc:'Made from premium silk fabric, this wrap dress flows beautifully for any occasion — day or night.' },
  { id:202, name:'Urban Stride Sneakers',     category:'footwear',   img:`images/product_sneakers.png`,                          price:119.00, rating:4.6, reviews:421 },
  { id:203, name:'Cashmere Crewneck',         category:'women',      img:`${UNSPLASH}/photo-1434389677669-e08b4cac3105?w=400&q=80`, price:139.00, rating:4.9, reviews:267 },
  { id:204, name:'Gold Chain Bracelet',       category:'accessories',img:`${UNSPLASH}/photo-1573408301185-9519f94a3e5a?w=400&q=80`, price:48.00,  rating:4.7, reviews:201 },
  { id:205, name:'Classic Chronograph Watch',category:'accessories', img:`images/product_watch.png`,                             price:299.00, rating:4.7, reviews:312 },
];

const testimonials = [
  { name:'Emily Johnson',   role:'Fashion Blogger',      text:"LuxeShop has completely transformed my wardrobe. The quality is exceptional and delivery was super fast. I've recommended it to all my friends!", stars:5, avatar:`${UNSPLASH}/photo-1494790108755-2616b612b786?w=80&q=80` },
  { name:'Michael Chen',    role:'Verified Buyer',        text:"Finally a store that delivers exactly what they promise. The leather tote I ordered is stunning — worth every penny. 5 stars from me!", stars:5, avatar:`${UNSPLASH}/photo-1507003211169-0a1dd7228f2d?w=80&q=80` },
  { name:'Sarah Williams',  role:'Lifestyle Influencer',  text:"The curation at LuxeShop is unmatched. I love how every item feels premium yet affordable. The packaging alone made me feel special!", stars:5, avatar:`${UNSPLASH}/photo-1438761681033-6461ffad8d80?w=80&q=80` },
  { name:'Ahmed Al-Rashid', role:'Regular Customer',      text:"Been shopping here for 2 years. The loyalty rewards are amazing and customer support always resolves any issue instantly. Highly recommend!", stars:5, avatar:`${UNSPLASH}/photo-1472099645785-5658abf4ff4e?w=80&q=80` },
  { name:'Priya Sharma',    role:'Fashion Enthusiast',    text:"The silk dress I bought is absolutely gorgeous. Fits perfectly and the material is so luxurious. Will definitely be ordering more soon!", stars:5, avatar:`${UNSPLASH}/photo-1487412720507-e7ab37603c6f?w=80&q=80` },
  { name:'James McCormick', role:'Gift Buyer',            text:"Bought a watch as a birthday gift and everyone was blown away. Excellent packaging, fast delivery, and the product feels premium. Brilliant!", stars:5, avatar:`${UNSPLASH}/photo-1500648767791-00dcc994a43e?w=80&q=80` },
];

// ─── ALL PRODUCTS (for lookup) ─────────────────
const ALL_PRODUCTS = [...products, ...newArrivals, ...bestSellers];

// ─── STATE ────────────────────────────────────
let cart = JSON.parse(localStorage.getItem('luxe_cart') || '[]');
let wishlist = JSON.parse(localStorage.getItem('luxe_wishlist') || '[]');
let currentFilter = 'all';
let testimonialIndex = 0;
let testimonialTotal = 0;
let currentPage = 'home';

// ─── HELPERS ─────────────────────────────────
const $ = id => document.getElementById(id);
const $$ = sel => document.querySelectorAll(sel);

function stars(n) {
  let s = '';
  for (let i = 1; i <= 5; i++) s += `<i class="fa${i <= Math.round(n) ? 's' : 'r'} fa-star"></i>`;
  return s;
}
function fmt(n) { return '$' + Number(n).toFixed(2); }
function pct(o, n) { return Math.round((1 - n / o) * 100) + '%'; }
function tagBadge(tag) {
  if (!tag) return '';
  const map = { sale: 'badge-sale', new: 'badge-new', hot: 'badge-hot' };
  return `<span class="${map[tag] || 'badge-new'}">${tag.toUpperCase()}</span>`;
}
function showToast(msg) {
  $('toast-msg').textContent = msg;
  $('toast').classList.add('show');
  setTimeout(() => $('toast').classList.remove('show'), 2800);
}
function updateBadges() {
  const ct = cart.reduce((a, c) => a + c.qty, 0);
  $('cart-count').textContent = ct;
  $('cart-total-items').textContent = ct;
  $('wishlist-count').textContent = wishlist.length;
  localStorage.setItem('luxe_cart', JSON.stringify(cart));
  localStorage.setItem('luxe_wishlist', JSON.stringify(wishlist));
}

// ─── PRODUCT CARD BUILDER ─────────────────────
function buildCard(p) {
  const inWish = wishlist.includes(p.id);
  const disc = p.old ? `<span class="price-off">-${pct(p.old, p.price)}</span>` : '';
  const oldP = p.old ? `<span class="price-old">${fmt(p.old)}</span>` : '';
  return `
  <div class="product-card" data-id="${p.id}" data-cat="${p.category}">
    <div class="product-img-wrap">
      <img src="${p.img}" alt="${p.name}" loading="lazy" onerror="this.src='${UNSPLASH}/photo-1441986300917-64674bd600d8?w=400&q=80'"/>
      <div class="product-badges">${tagBadge(p.tag)}</div>
      <div class="product-actions">
        <button class="action-btn wishlist-toggle${inWish ? ' liked' : ''}" data-id="${p.id}" title="Wishlist"><i class="fa${inWish ? 's' : 'r'} fa-heart"></i></button>
        <button class="action-btn quick-view-btn" data-id="${p.id}" title="Quick View"><i class="fas fa-expand"></i></button>
        <button class="action-btn cart-quick" data-id="${p.id}" title="Add to cart"><i class="fas fa-shopping-bag"></i></button>
      </div>
    </div>
    <div class="product-info">
      <span class="product-category">${p.category}</span>
      <h3 class="product-name">${p.name}</h3>
      <div class="product-rating"><span class="stars">${stars(p.rating)}</span><span class="rating-count">(${p.reviews})</span></div>
      <div class="product-price"><span class="price-new">${fmt(p.price)}</span>${oldP}${disc}</div>
      <button class="add-to-cart" data-id="${p.id}"><i class="fas fa-shopping-bag"></i> Add to Cart</button>
    </div>
  </div>`;
}

// ─── RENDER PRODUCTS ─────────────────────────
function renderGrid(gridId, items) {
  const grid = $(gridId);
  if (!grid) return;
  grid.innerHTML = items.map(buildCard).join('');
  attachCardEvents(grid);
}

function renderProducts(filter) {
  filter = filter || currentFilter;
  const filtered = filter === 'all' ? products : products.filter(p => p.category === filter);
  renderGrid('products-grid', filtered);
}

function renderShopGrid(filter) {
  filter = filter || 'all';
  const all = [...products, ...newArrivals];
  const filtered = filter === 'all' ? all : all.filter(p => p.category === filter);
  renderGrid('shop-grid', filtered);
}

function renderWomenGrid() {
  const filtered = [...products, ...newArrivals].filter(p => p.category === 'women');
  renderGrid('women-grid', filtered);
}

function renderMenGrid() {
  const filtered = [...products, ...newArrivals].filter(p => p.category === 'men');
  renderGrid('men-grid', filtered);
}

function renderArrivals() { renderGrid('arrivals-grid', newArrivals); }

function renderBestSellers() {
  const fp = $('feature-product');
  if (!fp) return;
  const main = bestSellers[0];
  fp.innerHTML = `
    <div class="fp-img"><img src="${main.img}" alt="${main.name}" onerror="this.src='${UNSPLASH}/photo-1441986300917-64674bd600d8?w=400&q=80'"/></div>
    <div class="fp-info">
      <span class="product-category">${main.category}</span>
      <h3 class="product-name">${main.name}</h3>
      <div class="product-rating"><span class="stars">${stars(main.rating)}</span><span class="rating-count">(${main.reviews} reviews)</span></div>
      <div class="product-price"><span class="price-new">${fmt(main.price)}</span></div>
      <p class="product-desc">${main.desc || ''}</p>
      <button class="add-to-cart" data-id="${main.id}"><i class="fas fa-shopping-bag"></i> Add to Cart</button>
    </div>`;
  fp.querySelector('.add-to-cart').addEventListener('click', () => addToCart(main.id));

  const list = $('best-sellers-list');
  if (!list) return;
  list.innerHTML = bestSellers.slice(1).map((p, i) => `
    <div class="bs-list-item" data-id="${p.id}">
      <img src="${p.img}" alt="${p.name}" onerror="this.src='${UNSPLASH}/photo-1441986300917-64674bd600d8?w=80&q=80'"/>
      <div class="bs-item-info">
        <div class="product-name">${p.name}</div>
        <div class="product-rating"><span class="stars">${stars(p.rating)}</span><span class="rating-count">(${p.reviews})</span></div>
        <div class="price-new">${fmt(p.price)}</div>
      </div>
      <div class="bs-rank">#${i + 2}</div>
    </div>`).join('');
}

// ─── CARD EVENTS ─────────────────────────────
function attachCardEvents(container) {
  container.querySelectorAll('.add-to-cart, .cart-quick').forEach(btn =>
    btn.addEventListener('click', e => { e.stopPropagation(); addToCart(+btn.dataset.id); }));
  container.querySelectorAll('.wishlist-toggle').forEach(btn =>
    btn.addEventListener('click', e => { e.stopPropagation(); toggleWishlist(+btn.dataset.id, btn); }));
  container.querySelectorAll('.quick-view-btn').forEach(btn =>
    btn.addEventListener('click', e => { e.stopPropagation(); openQuickView(+btn.dataset.id); }));
}

// ─── CART ─────────────────────────────────────
function addToCart(id) {
  const p = ALL_PRODUCTS.find(x => x.id === id);
  if (!p) return;
  const ex = cart.find(c => c.id === id);
  if (ex) ex.qty++;
  else cart.push({ id: p.id, name: p.name, price: p.price, img: p.img, qty: 1 });
  updateBadges();
  renderMiniCart();
  showToast(`"${p.name}" added to cart!`);
}

function removeFromCart(id) {
  cart = cart.filter(c => c.id !== id);
  updateBadges();
  renderMiniCart();
}

function renderMiniCart() {
  const el = $('mini-cart-items');
  const footer = $('mini-cart-footer');
  if (cart.length === 0) {
    el.innerHTML = `<div class="empty-cart"><i class="fas fa-shopping-bag"></i><p>Your cart is empty</p><button class="btn btn-primary btn-sm" data-page="shop">Start Shopping</button></div>`;
    footer.style.display = 'none';
    el.querySelector('[data-page]')?.addEventListener('click', () => navigateTo('shop'));
  } else {
    el.innerHTML = cart.map(c => `
      <div class="cart-item">
        <img src="${c.img}" alt="${c.name}" onerror="this.src='${UNSPLASH}/photo-1441986300917-64674bd600d8?w=80&q=80'"/>
        <div class="cart-item-info">
          <div class="cart-item-name">${c.name}</div>
          <div class="cart-item-price">${fmt(c.price)} × ${c.qty}</div>
        </div>
        <button class="cart-item-remove" data-id="${c.id}"><i class="fas fa-trash-alt"></i></button>
      </div>`).join('');
    footer.style.display = 'block';
    $('cart-subtotal').textContent = fmt(cart.reduce((a, c) => a + c.price * c.qty, 0));
    el.querySelectorAll('.cart-item-remove').forEach(btn =>
      btn.addEventListener('click', () => removeFromCart(+btn.dataset.id)));
  }
}

// ─── WISHLIST ─────────────────────────────────
function toggleWishlist(id, btn) {
  if (wishlist.includes(id)) {
    wishlist = wishlist.filter(w => w !== id);
    btn.classList.remove('liked');
    btn.innerHTML = '<i class="far fa-heart"></i>';
    showToast('Removed from wishlist');
  } else {
    wishlist.push(id);
    btn.classList.add('liked');
    btn.innerHTML = '<i class="fas fa-heart"></i>';
    showToast('Added to wishlist!');
  }
  updateBadges();
}

// ─── QUICK VIEW ───────────────────────────────
function openQuickView(id) {
  const p = ALL_PRODUCTS.find(x => x.id === id);
  if (!p) return;
  const disc = p.old ? `<span class="price-off">-${pct(p.old, p.price)}</span>` : '';
  const oldP = p.old ? `<span class="price-old">${fmt(p.old)}</span>` : '';
  $('modal-body').innerHTML = `
    <div class="modal-grid">
      <div class="modal-img"><img src="${p.img}" alt="${p.name}" onerror="this.src='${UNSPLASH}/photo-1441986300917-64674bd600d8?w=400&q=80'"/></div>
      <div class="modal-info">
        <span class="product-category">${p.category}</span>
        <h2 style="font-size:1.4rem;margin:8px 0 12px;">${p.name}</h2>
        <div class="product-rating" style="margin-bottom:14px;"><span class="stars">${stars(p.rating)}</span><span class="rating-count">(${p.reviews} reviews)</span></div>
        <div class="product-price" style="margin-bottom:20px;"><span class="price-new" style="font-size:1.5rem;">${fmt(p.price)}</span>${oldP}${disc}</div>
        <p style="color:var(--mid);font-size:.95rem;line-height:1.7;margin-bottom:24px;">Premium quality ${p.name.toLowerCase()} — crafted with attention to detail and designed to elevate your everyday style. Available in multiple sizes.</p>
        <div style="display:flex;gap:12px;">
          <button class="btn btn-primary" style="flex:1;" id="qv-cart-btn"><i class="fas fa-shopping-bag"></i> Add to Cart</button>
        </div>
      </div>
    </div>`;
  document.getElementById('qv-cart-btn').addEventListener('click', () => addToCart(p.id));
  $('modal-overlay').classList.add('active');
  document.body.style.overflow = 'hidden';
}

// ─── TESTIMONIALS ─────────────────────────────
function renderTestimonials() {
  const track = $('testimonials-track');
  const dotsEl = $('slider-dots');
  if (!track || !dotsEl) return;
  track.innerHTML = testimonials.map(t => `
    <div class="testimonial-card">
      <div class="t-quote"><i class="fas fa-quote-left"></i></div>
      <p class="t-text">${t.text}</p>
      <div class="t-footer">
        <img class="t-avatar" src="${t.avatar}" alt="${t.name}" onerror="this.style.display='none'"/>
        <div>
          <div class="t-name">${t.name}</div>
          <div class="t-role">${t.role}</div>
          <div class="t-stars">${stars(t.stars)}</div>
        </div>
      </div>
    </div>`).join('');
  const perView = window.innerWidth < 600 ? 1 : window.innerWidth < 900 ? 2 : 3;
  testimonialTotal = Math.ceil(testimonials.length / perView);
  dotsEl.innerHTML = Array.from({ length: testimonialTotal }, (_, i) =>
    `<button class="slider-dot${i === 0 ? ' active' : ''}" data-idx="${i}"></button>`).join('');
  dotsEl.querySelectorAll('.slider-dot').forEach(d =>
    d.addEventListener('click', () => goSlide(+d.dataset.idx, perView)));
}

function goSlide(idx, perView) {
  if (!perView) perView = window.innerWidth < 600 ? 1 : window.innerWidth < 900 ? 2 : 3;
  testimonialIndex = Math.max(0, Math.min(idx, testimonialTotal - 1));
  const track = $('testimonials-track');
  if (!track) return;
  const firstCard = track.querySelector('.testimonial-card');
  if (!firstCard) return;
  const cardWidth = firstCard.offsetWidth + 16;
  track.style.transform = `translateX(-${testimonialIndex * cardWidth * perView}px)`;
  $$('.slider-dot').forEach((d, i) => d.classList.toggle('active', i === testimonialIndex));
}

// ─── COUNTDOWN ────────────────────────────────
function startCountdown() {
  const end = new Date();
  end.setHours(end.getHours() + 11, end.getMinutes() + 47, end.getSeconds() + 33);
  const tick = () => {
    const diff = end - Date.now();
    if (diff <= 0 || !$('cd-hours')) return;
    const h = Math.floor(diff / 3.6e6);
    const m = Math.floor((diff % 3.6e6) / 6e4);
    const s = Math.floor((diff % 6e4) / 1000);
    const pad = n => String(n).padStart(2, '0');
    $('cd-hours').textContent = pad(h);
    $('cd-mins').textContent = pad(m);
    $('cd-secs').textContent = pad(s);
  };
  tick();
  setInterval(tick, 1000);
}

// ─── ANIMATED COUNTERS ────────────────────────
const counterObs = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const el = entry.target;
    const target = +el.dataset.count;
    const step = target / (2000 / 16);
    let cur = 0;
    const timer = setInterval(() => {
      cur = Math.min(cur + step, target);
      el.textContent = Math.floor(cur).toLocaleString();
      if (cur >= target) clearInterval(timer);
    }, 16);
    counterObs.unobserve(el);
  });
}, { threshold: 0.5 });

// ─── SCROLL ANIMATIONS ────────────────────────
const animObs = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in-view');
      animObs.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

function observeAnimations() {
  $$('[data-animate]').forEach(el => {
    el.classList.remove('in-view');
    animObs.observe(el);
  });
  $$('[data-count]').forEach(el => counterObs.observe(el));
}

// ─── SPA ROUTER ───────────────────────────────
function navigateTo(page) {
  if (page === currentPage) return;

  const transition = $('page-transition');

  // Flash enter
  transition.classList.add('enter');
  transition.classList.remove('leave');

  setTimeout(() => {
    // Switch pages
    $$('.page').forEach(p => p.classList.remove('active'));
    const target = $(`page-${page}`);
    if (target) {
      target.classList.add('active');
      // Restart animation
      target.style.animation = 'none';
      requestAnimationFrame(() => { target.style.animation = ''; });
    }

    // Update nav active state
    $$('.nav-link').forEach(l => l.classList.toggle('active', l.dataset.page === page));

    currentPage = page;
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Render page content
    renderPageContent(page);
    observeAnimations();

    // Flash leave
    transition.classList.remove('enter');
    transition.classList.add('leave');
    setTimeout(() => transition.classList.remove('leave'), 500);
  }, 280);
}

function renderPageContent(page) {
  switch (page) {
    case 'home':
      renderProducts('all');
      renderArrivals();
      renderBestSellers();
      renderTestimonials();
      reinitSlider();
      break;
    case 'shop':
      renderShopGrid('all');
      reinitShopFilters();
      break;
    case 'women':
      renderWomenGrid();
      break;
    case 'men':
      renderMenGrid();
      break;
    case 'categories':
    case 'contact':
      break;
  }
}

function reinitShopFilters() {
  const tabs = document.querySelector('#page-shop .filter-tabs');
  if (!tabs) return;
  tabs.querySelectorAll('.filter-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.querySelectorAll('.filter-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const grid = $('shop-grid');
      if (grid) {
        grid.style.opacity = '0';
        setTimeout(() => {
          renderShopGrid(tab.dataset.filter);
          grid.style.transition = 'opacity .3s';
          grid.style.opacity = '1';
        }, 180);
      }
    });
  });
}

function reinitSlider() {
  const prev = $('prev-btn');
  const next = $('next-btn');
  if (!prev || !next) return;
  prev.onclick = () => { const pv = window.innerWidth < 600 ? 1 : window.innerWidth < 900 ? 2 : 3; goSlide(testimonialIndex - 1, pv); };
  next.onclick = () => { const pv = window.innerWidth < 600 ? 1 : window.innerWidth < 900 ? 2 : 3; goSlide(testimonialIndex + 1, pv); };
}

// ─── GLOBAL DATA-PAGE CLICK HANDLER ───────────
document.addEventListener('click', e => {
  const target = e.target.closest('[data-page]');
  if (target) {
    const page = target.dataset.page;
    if (page) {
      e.preventDefault();
      navigateTo(page);
      // Close mobile nav if open
      closeMobileNav();
    }
  }
});

// ─── NAVBAR ───────────────────────────────────
function initNavbar() {
  window.addEventListener('scroll', () => {
    document.querySelector('.header').classList.toggle('scrolled', window.scrollY > 60);
    $('scroll-top').classList.toggle('show', window.scrollY > 400);
  });
}

// ─── MOBILE MENU ──────────────────────────────
function closeMobileNav() {
  $('hamburger').classList.remove('active');
  $('mobile-nav').classList.remove('active');
  $('mobile-overlay').classList.remove('active');
  document.body.style.overflow = '';
}

function initMobileMenu() {
  const ham = $('hamburger');
  const nav = $('mobile-nav');
  const over = $('mobile-overlay');
  const close = $('mobile-close');
  const toggle = () => {
    ham.classList.toggle('active');
    nav.classList.toggle('active');
    over.classList.toggle('active');
    document.body.style.overflow = nav.classList.contains('active') ? 'hidden' : '';
  };
  ham.addEventListener('click', toggle);
  close.addEventListener('click', closeMobileNav);
  over.addEventListener('click', closeMobileNav);
}

// ─── SEARCH ───────────────────────────────────
function initSearch() {
  $('search-toggle').addEventListener('click', () => {
    $('search-bar').classList.toggle('open');
    if ($('search-bar').classList.contains('open')) setTimeout(() => $('search-input').focus(), 100);
  });
  $('search-close').addEventListener('click', () => $('search-bar').classList.remove('open'));
  $('search-btn').addEventListener('click', () => {
    const q = $('search-input').value.trim();
    if (q) { showToast(`Searching for "${q}"…`); }
  });
  document.addEventListener('click', e => {
    if (!e.target.closest('.search-bar') && !e.target.closest('#search-toggle'))
      $('search-bar').classList.remove('open');
  });
}

// ─── MINI CART ────────────────────────────────
function initCart() {
  const open = () => { $('mini-cart').classList.add('active'); $('cart-overlay').classList.add('active'); document.body.style.overflow = 'hidden'; };
  const close = () => { $('mini-cart').classList.remove('active'); $('cart-overlay').classList.remove('active'); document.body.style.overflow = ''; };
  $('cart-btn').addEventListener('click', open);
  $('cart-close').addEventListener('click', close);
  $('cart-overlay').addEventListener('click', close);
}

// ─── MODAL ────────────────────────────────────
function initModal() {
  $('modal-close').addEventListener('click', () => { $('modal-overlay').classList.remove('active'); document.body.style.overflow = ''; });
  $('modal-overlay').addEventListener('click', e => {
    if (e.target === $('modal-overlay')) { $('modal-overlay').classList.remove('active'); document.body.style.overflow = ''; }
  });
}

// ─── HOME FILTER TABS ─────────────────────────
function initFilterTabs() {
  const tabs = document.querySelector('#page-home .filter-tabs');
  if (!tabs) return;
  tabs.querySelectorAll('.filter-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.querySelectorAll('.filter-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      currentFilter = tab.dataset.filter;
      const grid = $('products-grid');
      if (grid) {
        grid.style.opacity = '0';
        grid.style.transform = 'translateY(12px)';
        setTimeout(() => {
          renderProducts(currentFilter);
          grid.style.transition = 'opacity .3s, transform .3s';
          grid.style.opacity = '1';
          grid.style.transform = 'translateY(0)';
        }, 200);
      }
    });
  });
}

// ─── NEWSLETTER ───────────────────────────────
function initNewsletter() {
  const form = $('nl-form');
  if (form) form.addEventListener('submit', e => {
    e.preventDefault();
    const email = $('nl-email').value;
    $('nl-email').value = '';
    showToast(`Subscribed with ${email}! Welcome 🎉`);
  });
}

// ─── CONTACT FORM ─────────────────────────────
function initContact() {
  document.addEventListener('submit', e => {
    if (e.target.id === 'contact-form') {
      e.preventDefault();
      showToast('Message sent! We\'ll be in touch soon 💜');
      e.target.reset();
    }
  });
}

// ─── SLIDER AUTO ADVANCE ──────────────────────
function initSlider() {
  reinitSlider();
  setInterval(() => {
    const pv = window.innerWidth < 600 ? 1 : window.innerWidth < 900 ? 2 : 3;
    goSlide((testimonialIndex + 1) % testimonialTotal, pv);
  }, 5500);
}

// ─── SCROLL TO TOP ────────────────────────────
function initScrollTop() {
  $('scroll-top').addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

// ─── INIT ─────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  // Initial renders for home page
  renderProducts('all');
  renderArrivals();
  renderBestSellers();
  renderTestimonials();
  updateBadges();
  renderMiniCart();

  // Features
  initNavbar();
  initMobileMenu();
  initSearch();
  initCart();
  initModal();
  initFilterTabs();
  initNewsletter();
  initContact();
  initSlider();
  initScrollTop();
  startCountdown();

  // Animations
  observeAnimations();

  // Error fallback for images
  $$('img').forEach(img => img.addEventListener('error', function () {
    this.src = `${UNSPLASH}/photo-1441986300917-64674bd600d8?w=400&q=80`;
  }));
});
