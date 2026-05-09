/* ═══════════════════════════════════════════════════════
   PB STORE — Main Application Logic
   ═══════════════════════════════════════════════════════ */
const products = [{
        id: 1,
        name: 'Varsity Bomber Jacket',
        category: 'Boys Collection',
        price: 4500,
        originalPrice: 5999,
        rating: 5.0,
        reviews: 28,
        inStock: true,
        stock: 8,
        isNew: true,
        isSale: false,
        badge: 'NEW',
        description: 'Premium varsity bomber jacket with embroidered patches. Wool blend body with leather sleeves.',
        image: 'https://images.unsplash.com/photo-1548126032-079a0fb0099d?w=600&q=80',
        gallery: ['https://images.unsplash.com/photo-1548126032-079a0fb0099d?w=600&q=80'],
        sizes: ['S', 'M', 'L', 'XL'],
        colors: ['Black/White', 'Navy/Cream']
    },
    // ... rest of products
];

let cart = JSON.parse(localStorage.getItem('pb_cart') || '[]');
let wishlist = JSON.parse(localStorage.getItem('pb_wish') || '[]');
let currentView = 'grid';
let currentStep = 1;

/* ── LOADER ──────────────────────────────────────────── */
window.addEventListener('load', () => {
    const fill = document.getElementById('loaderFill');
    let w = 0;
    const iv = setInterval(() => {
        w += Math.random() * 25;
        if (w >= 100) {
            w = 100;
            clearInterval(iv);
        }
        fill.style.width = w + '%';
    }, 120);
    setTimeout(() => {
        document.getElementById('loader').classList.add('done');
        initHome();
    }, 1400);
});

/* ── CUSTOM CURSOR ───────────────────────────────────── */
const cur = document.getElementById('cursor');
const curF = document.getElementById('cursorFollower');
document.addEventListener('mousemove', e => {
    cur.style.left = e.clientX + 'px';
    cur.style.top = e.clientY + 'px';
    setTimeout(() => {
        curF.style.left = e.clientX + 'px';
        curF.style.top = e.clientY + 'px';
    }, 80);
});
document.addEventListener('mousedown', () => cur.classList.add('click'));
document.addEventListener('mouseup', () => cur.classList.remove('click'));

/* ── NAVBAR SCROLL ───────────────────────────────────── */
window.addEventListener('scroll', () => {
    document.getElementById('navbar').classList.toggle('scrolled', window.scrollY > 60);
});

/* ── PAGE NAV ────────────────────────────────────────── */
function showPage(name) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    const el = document.getElementById('page-' + name);
    if (el) el.classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    closeMobileMenu();

    if (name === 'cart') renderCart();
    if (name === 'wishlist') renderWishlist();
    if (name === 'checkout') {
        renderCheckoutSidebar();
        goStep(1);
    }
}

/* ── HOME INIT ───────────────────────────────────────── */
function initHome() {
    const newProds = products.filter(p => p.isNew).slice(0, 4);
    renderProductRow('newArrivalsRow', newProds);
    const best = [...products].sort((a, b) => b.rating - a.rating).slice(0, 4);
    renderProductsGrid('bestSellersGrid', best);
    updateCartCount();
    updateWishBadge();
}

/* ── SHOP PAGE ───────────────────────────────────────── */
function showShop(cat) {
    showPage('shop');
    const titles = {
        'all': 'All Products',
        'Boys Collection': 'Boys Collection',
        'Footwear': 'Footwear',
        'Accessories': 'Accessories',
        'New Arrivals': 'New Arrivals',
        'Sale': 'On Sale 🔥'
    };
    document.getElementById('shopTitle').textContent = titles[cat] || cat;
    document.getElementById('shopSub').textContent = cat === 'all' ?
        'Discover the full PB Store collection' :
        `Browse our ${titles[cat]} collection`;

    // Set sidebar filter
    if (['Boys Collection', 'Footwear', 'Accessories'].includes(cat)) {
        document.querySelectorAll('input[name="cat"]').forEach(r => r.checked = r.value === cat);
        document.getElementById('filterNew').checked = false;
        document.getElementById('filterSale').checked = false;
    } else if (cat === 'New Arrivals') {
        document.querySelectorAll('input[name="cat"]').forEach(r => r.checked = r.value === 'all');
        document.getElementById('filterNew').checked = true;
        document.getElementById('filterSale').checked = false;
    } else if (cat === 'Sale') {
        document.querySelectorAll('input[name="cat"]').forEach(r => r.checked = r.value === 'all');
        document.getElementById('filterNew').checked = false;
        document.getElementById('filterSale').checked = true;
    } else {
        document.querySelectorAll('input[name="cat"]').forEach(r => r.checked = r.value === 'all');
        document.getElementById('filterNew').checked = false;
        document.getElementById('filterSale').checked = false;
    }
    applyFilters();
}

function applyFilters() {
    var list = [...products];

    var catEl = document.querySelector('input[name="cat"]:checked');
    var cat = catEl ? catEl.value : 'all';

    var minEl = document.getElementById('priceMin');
    var maxEl = document.getElementById('priceMax');
    var newEl = document.getElementById('filterNew');
    var saleEl = document.getElementById('filterSale');
    var sortEl = document.getElementById('sortBy');

    var minP = minEl ? parseFloat(minEl.value) || 0 : 0;
    var maxP = maxEl ? parseFloat(maxEl.value) || Infinity : Infinity;
    var onlyNew = newEl ? newEl.checked : false;
    var onlySale = saleEl ? saleEl.checked : false;
    var sort = sortEl ? sortEl.value : 'default';

    if (cat !== 'all') list = list.filter(function(p) { return p.category === cat; });
    if (onlyNew) list = list.filter(function(p) { return p.isNew; });
    if (onlySale) list = list.filter(function(p) { return p.isSale; });
    list = list.filter(function(p) { return p.price >= minP && p.price <= maxP; });

    if (sort === 'price-asc') list.sort(function(a, b) { return a.price - b.price; });
    else if (sort === 'price-desc') list.sort(function(a, b) { return b.price - a.price; });
    else if (sort === 'name-asc') list.sort(function(a, b) { return a.name.localeCompare(b.name); });

    document.getElementById('resultsCount').textContent = list.length + ' product' + (list.length !== 1 ? 's' : '');
    renderShopGrid(list);
}

function clearFilters() {
    document.querySelectorAll('input[name="cat"]').forEach(r => r.checked = r.value === 'all');
    document.getElementById('priceMin').value = '';
    document.getElementById('priceMax').value = '';
    document.getElementById('filterNew').checked = false;
    document.getElementById('filterSale').checked = false;
    document.getElementById('sortBy').value = 'default';
    applyFilters();
}

function setView(v) {
    currentView = v;
    document.getElementById('gridViewBtn').classList.toggle('active', v === 'grid');
    document.getElementById('listViewBtn').classList.toggle('active', v === 'list');
    const grid = document.getElementById('shopGrid');
    grid.classList.toggle('list-view', v === 'list');
}

/* ── RENDER HELPERS ──────────────────────────────────── */
function productCardHTML(p, mini = false) {
    const inCart = cart.find(c => c.id === p.id);
    const inWish = wishlist.includes(p.id);
    const discount = p.originalPrice ? Math.round((1 - p.price / p.originalPrice) * 100) : 0;
    const stars = '★'.repeat(Math.round(p.rating)) + '☆'.repeat(5 - Math.round(p.rating));

    return `
    <div class="product-card ${mini ? 'mini' : ''}" data-id="${p.id}">
      <div class="pc-img-wrap" onclick="showProductPage(${p.id})">
        <img src="${p.image}" alt="${p.name}" loading="lazy"/>
        ${p.badge ? `<span class="pc-badge ${p.isSale ? 'sale' : ''}">${p.badge}</span>` : ''}
        ${discount ? `<span class="pc-discount">-${discount}%</span>` : ''}
        ${p.stock <= 5 && p.stock > 0 ? `<span class="pc-low">Only ${p.stock} left</span>` : ''}
        ${p.stock === 0 ? `<span class="pc-oos">Out of Stock</span>` : ''}
        <div class="pc-hover-actions">
          <button class="pc-action-btn ${inWish ? 'wishlisted' : ''}" onclick="event.stopPropagation(); toggleWish(${p.id})" title="Wishlist">♡</button>
          <button class="pc-action-btn" onclick="event.stopPropagation(); showProductPage(${p.id})" title="Quick View">👁</button>
        </div>
      </div>
      <div class="pc-info">
        <span class="pc-cat">${p.category}</span>
        <h3 class="pc-name" onclick="showProductPage(${p.id})">${p.name}</h3>
        <div class="pc-stars" title="${p.rating}/5 (${p.reviews} reviews)">${stars} <span>(${p.reviews})</span></div>
        <div class="pc-price-row">
          <span class="pc-price">Rs. ${p.price.toLocaleString()}</span>
          ${p.originalPrice ? `<span class="pc-old">Rs. ${p.originalPrice.toLocaleString()}</span>` : ''}
        </div>
        <button class="pc-add-btn ${inCart ? 'added' : ''} ${p.stock === 0 ? 'oos' : ''}"
          onclick="event.stopPropagation(); ${p.stock > 0 ? `addToCart(${p.id})` : ''}"
          ${p.stock === 0 ? 'disabled' : ''}>
          ${p.stock === 0 ? 'Out of Stock' : inCart ? '✓ In Basket' : 'Add to Basket'}
        </button>
      </div>
    </div>
  `;
}

function renderShopGrid(list) {
  const g = document.getElementById('shopGrid');
  if (!list.length) { g.innerHTML = '<div class="empty-state"><p>No products match your filters.</p><button class="btn-ghost" onclick="clearFilters()">Clear Filters</button></div>'; return; }
  g.innerHTML = list.map(p => productCardHTML(p)).join('');
}

function renderProductsGrid(id, list) {
  const g = document.getElementById(id);
  if (!g) return;
  g.innerHTML = list.map(p => productCardHTML(p)).join('');
}

function renderProductRow(id, list) {
  const g = document.getElementById(id);
  if (!g) return;
  g.innerHTML = list.map(p => productCardHTML(p, true)).join('');
}

/* ── PRODUCT DETAIL PAGE ─────────────────────────────── */
function showProductPage(id) {
  const p = products.find(x => x.id === id);
  if (!p) return;
  const inWish = wishlist.includes(p.id);
  const discount = p.originalPrice ? Math.round((1 - p.price/p.originalPrice)*100) : 0;

  document.getElementById('productBreadcrumb').innerHTML = `
    <button onclick="showPage('home')">Home</button> /
    <button onclick="showShop('${p.category}')">${p.category}</button> /
    <span>${p.name}</span>
  `;

  document.getElementById('productDetailLayout').innerHTML = `
    <div class="pd-gallery">
      <div class="pd-main-img" id="pdMainImg">
        <img src="${p.gallery[0]}" alt="${p.name}" id="pdMainImgEl"/>
      </div>
      <div class="pd-thumbs">
        ${p.gallery.map((img, i) => `
          <div class="pd-thumb ${i===0?'active':''}" onclick="changeMainImg(this,'${img}')">
            <img src="${img}" alt="view ${i+1}" loading="lazy"/>
          </div>
        `).join('')}
      </div>
    </div>
    <div class="pd-info">
      <span class="pc-cat">${p.category}</span>
      <h1 class="pd-name">${p.name}</h1>
      <div class="pd-rating">
        ${'★'.repeat(Math.round(p.rating))}${'☆'.repeat(5-Math.round(p.rating))}
        <span>${p.rating} · ${p.reviews} reviews</span>
      </div>
      <div class="pd-price-wrap">
        <span class="pd-price">Rs. ${p.price.toLocaleString()}</span>
        ${p.originalPrice ? `<span class="pd-old">Rs. ${p.originalPrice.toLocaleString()}</span><span class="pd-disc">-${discount}%</span>` : ''}
      </div>
      <p class="pd-desc">${p.description}</p>
      <div class="pd-attr">
        <div class="pd-sizes">
          <span class="pd-attr-label">Size:</span>
          <div class="size-btns" id="sizeBtns">
            ${p.sizes.map((s,i) => `<button class="size-btn ${i===0?'selected':''}" onclick="selectSize(this,'${s}')">${s}</button>`).join('')}
          </div>
        </div>
        <div class="pd-colors">
          <span class="pd-attr-label">Color:</span>
          <div class="color-btns" id="colorBtns">
            ${p.colors.map((c,i) => `<button class="color-tag ${i===0?'selected':''}" onclick="selectColor(this,'${c}')">${c}</button>`).join('')}
          </div>
        </div>
      </div>
      <div class="pd-qty-row">
        <span class="pd-attr-label">Qty:</span>
        <div class="pd-qty">
          <button onclick="pdQty(-1)">−</button>
          <span id="pdQtyVal">1</span>
          <button onclick="pdQty(1)">+</button>
        </div>
        <span class="pd-stock ${p.stock <= 5 ? 'low' : ''}">
          ${p.stock > 0 ? (p.stock <= 5 ? `⚠ Only ${p.stock} left!` : `✓ In Stock`) : '✗ Out of Stock'}
        </span>
      </div>
      <div class="pd-btns">
        <button class="btn-primary pd-add" onclick="addToCart(${p.id})" ${p.stock===0?'disabled':''}>
          ${p.stock===0?'Out of Stock':'Add to Basket'}
        </button>
        <button class="btn-wish ${inWish?'active':''}" onclick="toggleWish(${p.id}); this.classList.toggle('active')" title="Wishlist">
          ${inWish?'♥':'♡'}
        </button>
      </div>
      <div class="pd-meta">
        <span>📦 Free shipping on orders over Rs. 5,000</span>
        <span>↩ 7-day easy returns</span>
      </div>
    </div>
  `;

  const related = products.filter(x => x.category === p.category && x.id !== id).slice(0,4);
  renderProductRow('relatedProducts', related);
  showPage('product');
}

function changeMainImg(thumb, src) {
  document.getElementById('pdMainImgEl').src = src;
  document.querySelectorAll('.pd-thumb').forEach(t => t.classList.remove('active'));
  thumb.classList.add('active');
}

let selectedSize = null, selectedColor = null, pdQtyVal = 1;

function selectSize(btn, s) {
  selectedSize = s;
  document.querySelectorAll('.size-btn').forEach(b => b.classList.remove('selected'));
  btn.classList.add('selected');
}
function selectColor(btn, c) {
  selectedColor = c;
  document.querySelectorAll('.color-tag').forEach(b => b.classList.remove('selected'));
  btn.classList.add('selected');
}
function pdQty(delta) {
  pdQtyVal = Math.max(1, Math.min(pdQtyVal + delta, 10));
  document.getElementById('pdQtyVal').textContent = pdQtyVal;
}

/* ── CART ────────────────────────────────────────────── */
function addToCart(id) {
  const p = products.find(x => x.id === id);
  if (!p || p.stock === 0) return;
  const existing = cart.find(c => c.id === id);
  if (existing) {
    existing.qty = Math.min(existing.qty + (pdQtyVal || 1), p.stock);
  } else {
    cart.push({ ...p, qty: pdQtyVal || 1 });
  }
  pdQtyVal = 1;
  saveCart();
  updateCartCount();
  refreshCardButtons();
  showToast(`${p.name} added to basket 🛒`);
  openCartDrawer();
}

function removeFromCart(id) {
  cart = cart.filter(c => c.id !== id);
  saveCart();
  updateCartCount();
  refreshCardButtons();
  renderCart();
  renderDrawer();
}

function changeQty(id, delta) {
  const item = cart.find(c => c.id === id);
  if (!item) return;
  const maxStock = products.find(p => p.id === id)?.stock || 99;
  item.qty = Math.max(1, Math.min(item.qty + delta, maxStock));
  if (item.qty === 0) { removeFromCart(id); return; }
  saveCart();
  renderCart();
  renderDrawer();
}

function clearCart() { cart = []; saveCart(); updateCartCount(); }
function saveCart() { localStorage.setItem('pb_cart', JSON.stringify(cart)); }

function updateCartCount() {
  const total = cart.reduce((s,c) => s + c.qty, 0);
  const el = document.getElementById('cartCount');
  el.textContent = total;
  el.style.display = total > 0 ? 'flex' : 'none';
  document.getElementById('cartSubtitle').textContent = total
    ? `${total} item${total>1?'s':''} in your basket`
    : 'Your basket is empty';
}

function renderCart() {
  const wrap = document.getElementById('cartItems');
  const sumWrap = document.getElementById('cartSummary');
  if (!wrap) return;

  if (!cart.length) {
    wrap.innerHTML = `
      <div class="cart-empty">
        <div class="empty-bag">🛍</div>
        <h3>Your basket is empty</h3>
        <p>Looks like you haven't added anything yet. Let's fix that.</p>
        <button class="btn-primary" onclick="showShop('all')">Start Shopping</button>
      </div>`;
    sumWrap.innerHTML = '';
    return;
  }

  wrap.innerHTML = cart.map(item => {
    const disc = item.originalPrice ? Math.round((1 - item.price/item.originalPrice)*100) : 0;
    return `
    <div class="cart-row">
      <img src="${item.image}" alt="${item.name}" onclick="showProductPage(${item.id})"/>
      <div class="cart-row-info">
        <span class="cart-row-cat">${item.category}</span>
        <h4 onclick="showProductPage(${item.id})">${item.name}</h4>
        <span class="cart-row-price">Rs. ${item.price.toLocaleString()} ${disc ? `<del>Rs. ${item.originalPrice.toLocaleString()}</del>` : ''}</span>
      </div>
      <div class="cart-row-qty">
        <button onclick="changeQty(${item.id},-1)">−</button>
        <span>${item.qty}</span>
        <button onclick="changeQty(${item.id},1)">+</button>
      </div>
      <div class="cart-row-total">Rs. ${(item.price * item.qty).toLocaleString()}</div>
      <button class="cart-row-del" onclick="removeFromCart(${item.id})">✕</button>
    </div>`;
  }).join('');

  const sub = cart.reduce((s,c) => s + c.price*c.qty, 0);
  const ship = sub >= 5000 ? 0 : 350;
  const total = sub + ship;

  sumWrap.innerHTML = `
    <div class="summary-card">
      <h3>Order Summary</h3>
      <div class="sum-row"><span>Subtotal (${cart.reduce((s,c)=>s+c.qty,0)} items)</span><span>Rs. ${sub.toLocaleString()}</span></div>
      <div class="sum-row"><span>Shipping</span><span>${ship===0?'<b class="green">FREE</b>':'Rs. '+ship.toLocaleString()}</span></div>
      ${ship>0?`<div class="free-ship-bar"><div style="width:${Math.min(100,(sub/5000)*100)}%"></div></div><p class="free-hint">Rs. ${(5000-sub).toLocaleString()} more for free shipping!</p>`:'<p class="free-hint green">🎉 You qualify for free shipping!</p>'}
      <div class="sum-row total-row"><span>Total</span><span>Rs. ${total.toLocaleString()}</span></div>
      <button class="btn-primary full" onclick="showPage('checkout')">Proceed to Checkout →</button>
      <button class="btn-ghost full mt8" onclick="showShop('all')">Continue Shopping</button>
    </div>
  `;
}

function refreshCardButtons() {
  document.querySelectorAll('.product-card').forEach(card => {
    const id = parseInt(card.dataset.id);
    const btn = card.querySelector('.pc-add-btn');
    if (!btn) return;
    const inCart = cart.find(c => c.id === id);
    const p = products.find(x => x.id === id);
    if (p && p.stock > 0) {
      btn.textContent = inCart ? '✓ In Basket' : 'Add to Basket';
      btn.classList.toggle('added', !!inCart);
    }
  });
}

/* ── CART DRAWER ─────────────────────────────────────── */
function openCartDrawer() {
  renderDrawer();
  document.getElementById('cartDrawer').classList.add('open');
  document.getElementById('cartDrawerOverlay').classList.add('open');
}
function closeCartDrawer() {
  document.getElementById('cartDrawer').classList.remove('open');
  document.getElementById('cartDrawerOverlay').classList.remove('open');
}
function renderDrawer() {
  const sub = cart.reduce((s,c) => s + c.price*c.qty, 0);
  const total = sub >= 5000 ? sub : sub + 350;
  document.getElementById('drawerCount').textContent = cart.reduce((s,c)=>s+c.qty,0);
  document.getElementById('drawerItems').innerHTML = cart.length
    ? cart.map(item => `
      <div class="drawer-item">
        <img src="${item.image}" alt="${item.name}"/>
        <div class="drawer-item-info">
          <p>${item.name}</p>
          <span>Rs. ${item.price.toLocaleString()} × ${item.qty}</span>
        </div>
        <button class="drawer-del" onclick="removeFromCart(${item.id}); renderDrawer()">✕</button>
      </div>`).join('')
    : '<p class="drawer-empty">Basket is empty</p>';
  document.getElementById('drawerFooter').innerHTML = cart.length ? `
    <div class="drawer-total"><span>Total</span><strong>Rs. ${total.toLocaleString()}</strong></div>
    <button class="btn-primary full" onclick="closeCartDrawer(); showPage('checkout')">Checkout →</button>
    <button class="btn-ghost full mt8" onclick="closeCartDrawer(); showPage('cart')">View Basket</button>
  ` : '';
}

/* ── WISHLIST ─────────────────────────────────────────── */
function toggleWish(id) {
  const idx = wishlist.indexOf(id);
  const p = products.find(x => x.id === id);
  if (idx === -1) { wishlist.push(id); showToast(`${p.name} added to wishlist ♥`); }
  else { wishlist.splice(idx, 1); showToast(`${p.name} removed from wishlist`); }
  localStorage.setItem('pb_wish', JSON.stringify(wishlist));
  updateWishBadge();
}
function updateWishBadge() {
  document.getElementById('wishBadge').style.display = wishlist.length ? 'block' : 'none';
}
function renderWishlist() {
  const g = document.getElementById('wishlistGrid');
  if (!wishlist.length) {
    g.innerHTML = `<div class="empty-state full"><p>Your wishlist is empty.</p><button class="btn-primary" onclick="showShop('all')">Browse Products</button></div>`;
    return;
  }
  const list = products.filter(p => wishlist.includes(p.id));
  renderProductsGrid('wishlistGrid', list);
}

/* ── CHECKOUT ─────────────────────────────────────────── */
function goStep(n) {
  if (n === 2) {
    const required = ['firstName','lastName','email','phone','address','city','postcode'];
    let ok = true;
    required.forEach(id => {
      const el = document.getElementById(id);
      if (!el || !el.value.trim()) { if(el) el.classList.add('invalid'); ok = false; }
      else el.classList.remove('invalid');
    });
    if (!ok) { showToast('Please fill in all required fields ⚠', true); return; }
  }
  if (n === 3) {
    const payMethod = document.querySelector('input[name="payMethod"]:checked').value;
    if (payMethod === 'card') {
      const req = ['cardName','cardNumber','expiry','cvv'];
      let ok = true;
      req.forEach(id => {
        const el = document.getElementById(id);
        if (!el.value.trim()) { el.classList.add('invalid'); ok = false; }
        else el.classList.remove('invalid');
      });
      if (!ok) { showToast('Please fill in payment details ⚠', true); return; }
    }
    renderReview();
  }
  currentStep = n;
  for (let i = 1; i <= 3; i++) {
    document.getElementById('step'+i).className = 'step' + (i < n ? ' done' : i === n ? ' active' : '');
    document.getElementById('panel'+i).classList.toggle('hidden', i !== n);
  }
}

function renderReview() {
  const sub = cart.reduce((s,c) => s + c.price*c.qty, 0);
  const ship = sub >= 5000 ? 0 : 350;
  document.getElementById('reviewOrder').innerHTML = cart.map(item => `
    <div class="review-item">
      <img src="${item.image}" alt="${item.name}"/>
      <div><p>${item.name}</p><span>Qty: ${item.qty}</span></div>
      <span>Rs. ${(item.price*item.qty).toLocaleString()}</span>
    </div>`).join('') + `<div class="review-item-total">Total: Rs. ${(sub+ship).toLocaleString()}</div>`;

  const fn = document.getElementById('firstName')?.value;
  const payMethod = document.querySelector('input[name="payMethod"]:checked').value;
  document.getElementById('reviewDetails').innerHTML = `
    <div class="review-meta">
      <div><label>Name</label><span>${fn} ${document.getElementById('lastName')?.value}</span></div>
      <div><label>Email</label><span>${document.getElementById('email')?.value}</span></div>
      <div><label>Address</label><span>${document.getElementById('address')?.value}, ${document.getElementById('city')?.value}</span></div>
      <div><label>Payment</label><span>${payMethod === 'card' ? '💳 Card ending in ' + (document.getElementById('cardNumber')?.value.slice(-4)||'****') : '💵 Cash on Delivery'}</span></div>
    </div>`;
}

function renderCheckoutSidebar() {
  const sub = cart.reduce((s,c) => s + c.price*c.qty, 0);
  const ship = sub >= 5000 ? 0 : 350;
  const total = sub + ship;
  document.getElementById('checkoutSidebar').innerHTML = `
    <div class="summary-card sticky">
      <h3>Your Order</h3>
      ${cart.map(item => `
        <div class="co-mini">
          <img src="${item.image}" alt="${item.name}"/>
          <div><p>${item.name}</p><span>× ${item.qty}</span></div>
          <span>Rs. ${(item.price*item.qty).toLocaleString()}</span>
        </div>`).join('')}
      <hr/>
      <div class="sum-row"><span>Subtotal</span><span>Rs. ${sub.toLocaleString()}</span></div>
      <div class="sum-row"><span>Shipping</span><span>${ship===0?'<b class="green">FREE</b>':'Rs. '+ship}</span></div>
      <div class="sum-row total-row"><span>Total</span><span>Rs. ${total.toLocaleString()}</span></div>
    </div>`;
}

function placeOrder() {
  if (!cart.length) { showToast('Your basket is empty!', true); return; }
  const ref = 'PB' + Date.now().toString().slice(-7);
  const sub = cart.reduce((s,c) => s + c.price*c.qty, 0);
  const ship = sub >= 5000 ? 0 : 350;

  const orders = JSON.parse(localStorage.getItem('pb_orders') || '[]');
  orders.push({
    ref, date: new Date().toISOString(),
    name: document.getElementById('firstName')?.value + ' ' + document.getElementById('lastName')?.value,
    items: [...cart], total: sub + ship
  });
  localStorage.setItem('pb_orders', JSON.stringify(orders));

  document.getElementById('successName').textContent = document.getElementById('firstName')?.value || 'Friend';
  document.getElementById('successRef').textContent = ref;
  document.getElementById('successItems').innerHTML = `
    <div class="success-list">
      ${cart.map(item => `
        <div class="success-row">
          <img src="${item.image}" alt="${item.name}"/>
          <span>${item.name} × ${item.qty}</span>
          <span>Rs. ${(item.price*item.qty).toLocaleString()}</span>
        </div>`).join('')}
      <div class="success-total">Total Paid: Rs. ${(sub+ship).toLocaleString()}</div>
    </div>`;

  cart = []; saveCart(); updateCartCount();
  showPage('success');
}

/* ── FORMAT HELPERS ──────────────────────────────────── */
function formatCard(input) {
  let v = input.value.replace(/\D/g,'').substring(0,16);
  input.value = v.replace(/(.{4})/g,'$1 ').trim();
}
function formatExpiry(input) {
  let v = input.value.replace(/\D/g,'');
  if (v.length >= 2) v = v.substring(0,2) + '/' + v.substring(2);
  input.value = v;
}

/* ── SEARCH ──────────────────────────────────────────── */
function toggleSearch() {
  document.getElementById('searchOverlay').classList.toggle('open');
  if (document.getElementById('searchOverlay').classList.contains('open')) {
    setTimeout(() => document.getElementById('searchInput').focus(), 200);
  }
}
function liveSearch(q) {
  const res = document.getElementById('searchResults');
  if (!q.trim()) { res.innerHTML = ''; return; }
  const found = products.filter(p =>
    p.name.toLowerCase().includes(q.toLowerCase()) ||
    p.category.toLowerCase().includes(q.toLowerCase())
  );
  res.innerHTML = found.length
    ? found.map(p => `
        <div class="search-item" onclick="toggleSearch(); showProductPage(${p.id})">
          <img src="${p.image}" alt="${p.name}"/>
          <div><strong>${p.name}</strong><span>${p.category} · Rs. ${p.price.toLocaleString()}</span></div>
        </div>`).join('')
    : '<p class="no-results">No products found for "' + q + '"</p>';
}

/* ── MISC ────────────────────────────────────────────── */
function toggleMenu() {
  document.getElementById('navMenu').classList.toggle('mobile-open');
  document.getElementById('hamburger').classList.toggle('open');
}
function closeMobileMenu() {
  document.getElementById('navMenu').classList.remove('mobile-open');
  document.getElementById('hamburger').classList.remove('open');
}

function subscribeNewsletter() {
  const email = document.getElementById('newsletterEmail').value;
  if (!email.includes('@')) { showToast('Please enter a valid email ⚠', true); return; }
  showToast('🎉 Subscribed! Welcome to the PB family!');
  document.getElementById('newsletterEmail').value = '';
}

function sendMessage() {
  const name = document.getElementById('contactName').value;
  const email = document.getElementById('contactEmail').value;
  const msg = document.getElementById('contactMsg').value;
  if (!name || !email || !msg) { showToast('Please fill all fields ⚠', true); return; }
  showToast('✅ Message sent! We\'ll get back to you soon.');
  document.getElementById('contactName').value = '';
  document.getElementById('contactEmail').value = '';
  document.getElementById('contactMsg').value = '';
}

function showToast(msg, err = false) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.className = 'toast show' + (err ? ' err' : '');
  clearTimeout(t._t);
  t._t = setTimeout(() => t.className = 'toast', 3200);
}

// Payment method toggle
document.addEventListener('change', e => {
  if (e.target.name === 'payMethod') {
    const cardForm = document.getElementById('cardForm');
    if (cardForm) cardForm.style.display = e.target.value === 'card' ? 'block' : 'none';
    document.querySelectorAll('.pay-method').forEach(m => m.classList.remove('active-pay'));
    e.target.closest('.pay-method').classList.add('active-pay');
  }
});