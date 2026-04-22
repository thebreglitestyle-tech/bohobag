/* ════════════════════════════════════
   ANDINI STUDIO — script.js
════════════════════════════════════ */

/* ─────────────────────────────────────
   PRODUCT DATA
   Add new products here when ready.
   Each object: { name, price, compare, save, stock, badge, img }
───────────────────────────────────── */
const products = [
  { name: 'The Strawberry Tote',  price: '$68', compare: '$95',  save: 'Save 28%', stock: 4, badge: 'Bestseller',     img: 'bag1.jpg' },
  { name: 'The Ivory Dream',      price: '$72', compare: '$98',  save: 'Save 26%', stock: 6, badge: 'New Arrival',    img: 'bag2.jpg' },
  { name: 'The Coastal Hobo',     price: '$75', compare: '$105', save: 'Save 29%', stock: 3, badge: 'Fan Favorite',   img: 'bag3.jpg' },
  { name: 'The Market Girl',      price: '$79', compare: '$112', save: 'Save 29%', stock: 5, badge: 'Pinterest Pick', img: 'bag4.jpg' },
  { name: 'The Boho Wanderer',    price: '$82', compare: '$118', save: 'Save 31%', stock: 2, badge: 'Limited Edition',img: 'bag5.jpg' },
  { name: 'The Studio Classic',   price: '$85', compare: '$120', save: 'Save 29%', stock: 7, badge: 'Most Loved',     img: 'bag6.jpg' },
];

/* All gallery images (used as thumbnails on product page) */
const allImgs = ['bag1.jpg','bag2.jpg','bag3.jpg','bag4.jpg','bag5.jpg','bag6.jpg'];

/* ─────────────────────────────────────
   PAGE NAVIGATION
───────────────────────────────────── */

/**
 * Show the product detail page for a given product index.
 * @param {number} idx - Index from the products array
 */
function showProduct(idx) {
  const p = products[idx];

  // Populate product page fields
  document.getElementById('pp-name').textContent    = p.name;
  document.getElementById('pp-price').textContent   = p.price;
  document.getElementById('pp-compare').textContent = p.compare;
  document.getElementById('pp-save').textContent    = p.save;
  document.getElementById('pp-stock').textContent   = p.stock;
  document.getElementById('pp-badge').textContent   = p.badge;

  // Sticky bar
  document.getElementById('sticky-name').textContent  = p.name;
  document.getElementById('sticky-price').textContent = p.price;

  // Main image
  document.getElementById('main-product-img').src = p.img;

  // Build thumbnails
  const thumbContainer = document.getElementById('gallery-thumbs');
  thumbContainer.innerHTML = '';
  allImgs.forEach((src, i) => {
    const img = document.createElement('img');
    img.src       = src;
    img.alt       = products[i] ? products[i].name : src;
    img.className = 'thumb' + (i === idx ? ' active' : '');
    img.onclick   = () => {
      document.getElementById('main-product-img').src = src;
      thumbContainer.querySelectorAll('.thumb').forEach(t => t.classList.remove('active'));
      img.classList.add('active');
    };
    thumbContainer.appendChild(img);
  });

  // Build related products (exclude current)
  const relGrid = document.getElementById('related-grid');
  relGrid.innerHTML = '';
  products
    .filter((_, i) => i !== idx)
    .slice(0, 4)
    .forEach(rp => {
      const realIdx = products.findIndex(x => x.name === rp.name);
      relGrid.innerHTML += `
        <div class="product-card" onclick="showProduct(${realIdx}); window.scrollTo(0,0)">
          <div class="product-img-wrap" style="aspect-ratio:3/4">
            <img src="${rp.img}" alt="${rp.name}" style="width:100%;height:100%;object-fit:cover">
          </div>
          <div class="product-info">
            <div class="product-name" style="font-size:16px">${rp.name}</div>
            <div class="product-price-row">
              <span class="product-price">${rp.price}</span>
              <span class="product-compare">${rp.compare}</span>
            </div>
          </div>
        </div>`;
    });

  // Switch view
  document.body.classList.add('product-view');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

/** Return to the homepage. */
function showHome() {
  document.body.classList.remove('product-view');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

/* ─────────────────────────────────────
   FAQ ACCORDION
───────────────────────────────────── */

/**
 * Toggle a FAQ item open/closed.
 * @param {HTMLButtonElement} btn - The clicked .faq-q button
 */
function toggleFaq(btn) {
  const item   = btn.parentElement;
  const isOpen = item.classList.contains('open');
  // Close all open items first
  document.querySelectorAll('.faq-item.open').forEach(i => i.classList.remove('open'));
  if (!isOpen) item.classList.add('open');
}

/* ─────────────────────────────────────
   COLOR SELECTOR
───────────────────────────────────── */

/**
 * Mark a color swatch as selected.
 * @param {HTMLElement} el   - The clicked swatch element
 * @param {string}      name - Display name of the color
 */
function selectColor(el, name) {
  document.querySelectorAll('.color-swatch').forEach(s => s.classList.remove('active'));
  el.classList.add('active');
  document.getElementById('selected-color').textContent = name;
}

/* ─────────────────────────────────────
   CART
───────────────────────────────────── */

/** Add the current product to cart (UI feedback only — wire to Shopify AJAX API). */
function addToCart() {
  // Increment nav badge
  const badge = document.querySelector('.cart-badge');
  badge.textContent = parseInt(badge.textContent) + 1;

  // Button feedback
  const btn = document.querySelector('.atc-btn');
  btn.textContent     = '✓ Added! Continue Shopping';
  btn.style.background = '#27ae60';
  setTimeout(() => {
    btn.textContent      = 'Add To Cart — Limited Stock';
    btn.style.background = '';
  }, 2500);
}

/* ─────────────────────────────────────
   COUNTDOWN TIMER
───────────────────────────────────── */
let totalSeconds = 8 * 3600 + 47 * 60 + 33;

function updateTimer() {
  totalSeconds--;
  if (totalSeconds < 0) totalSeconds = 86400; // reset at midnight

  const h = String(Math.floor(totalSeconds / 3600)).padStart(2, '0');
  const m = String(Math.floor((totalSeconds % 3600) / 60)).padStart(2, '0');
  const s = String(totalSeconds % 60).padStart(2, '0');

  const th = document.getElementById('t-h');
  const tm = document.getElementById('t-m');
  const ts = document.getElementById('t-s');
  if (th) th.textContent = h;
  if (tm) tm.textContent = m;
  if (ts) ts.textContent = s;
}

setInterval(updateTimer, 1000);

/* ─────────────────────────────────────
   SOCIAL PROOF POPUP
───────────────────────────────────── */
const spMessages = [
  { emoji: '👜', name: 'Emma from Austin',                        msg: '12 people bought today · ⭐ Bestseller' },
  { emoji: '✨', name: 'Sophia from LA bought The Ivory Dream',   msg: 'Just now · 4.9 stars' },
  { emoji: '🌿', name: 'Madison just left a 5-star review',       msg: '"Even more beautiful in person!"' },
  { emoji: '🔥', name: '3 people viewing this right now',         msg: 'The Boho Wanderer — only 2 left!' },
];
let spIdx = 0;

function rotateSP() {
  const popup = document.getElementById('social-proof-popup');
  if (!popup) return;

  popup.classList.remove('hidden');
  const msg = spMessages[spIdx % spMessages.length];
  popup.querySelector('.sp-avatar').textContent        = msg.emoji;
  popup.querySelector('.sp-text strong').textContent   = msg.name;
  popup.querySelector('.sp-text span').textContent     = msg.msg;
  spIdx++;

  // Auto-hide after 4.5 s
  setTimeout(() => popup.classList.add('hidden'), 4500);
}

// Start after 3 s, then repeat every 8 s
setTimeout(() => {
  rotateSP();
  setInterval(rotateSP, 8000);
}, 3000);

/* ─────────────────────────────────────
   EXIT INTENT POPUP
───────────────────────────────────── */
let exitShown = false;

document.addEventListener('mouseleave', (e) => {
  if (e.clientY < 20 && !exitShown) {
    document.getElementById('exit-overlay').classList.add('show');
    exitShown = true;
  }
});

/** Close the exit-intent popup. */
function closeExit() {
  document.getElementById('exit-overlay').classList.remove('show');
}

/** Handle discount claim — replace popup content with success message. */
function claimDiscount() {
  const email = document.getElementById('exit-email').value.trim();
  if (!email) {
    alert('Please enter your email address.');
    return;
  }
  const popup = document.querySelector('.exit-popup');
  popup.innerHTML = `
    <div style="padding:20px;text-align:center">
      <div style="font-size:48px;margin-bottom:16px">🎉</div>
      <h2 style="font-family:'Cormorant Garamond',serif;font-size:28px;color:var(--deep);margin-bottom:10px">You're In!</h2>
      <p style="color:var(--muted);font-size:14px;line-height:1.7">
        Your 10% discount code <strong style="color:var(--accent)">ANDINI10</strong>
        has been sent to <strong>${email}</strong>. Happy shopping!
      </p>
      <button
        onclick="closeExit()"
        style="margin-top:20px;padding:12px 28px;background:var(--accent);color:white;border:none;
               font-size:11px;letter-spacing:.15em;text-transform:uppercase;cursor:pointer;
               font-family:'Jost',sans-serif;font-weight:600">
        Shop Now →
      </button>
    </div>`;
}

/* ─────────────────────────────────────
   STICKY ADD TO CART — SCROLL TRIGGER
───────────────────────────────────── */
window.addEventListener('scroll', () => {
  if (document.body.classList.contains('product-view')) {
    const atc = document.getElementById('sticky-atc');
    atc.classList.toggle('visible', window.scrollY > 400);
  }
});
