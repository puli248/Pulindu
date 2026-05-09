// ═══════════════════════════════════════════════════════════════
// PB STORE — Products Database & Functions
// ═══════════════════════════════════════════════════════════════

// PRODUCT DATABASE
// ═══════════════════════════════════════════════════════════════
// PB STORE — Products Database & Functions
// ═══════════════════════════════════════════════════════════════

const products = [{
        id: 1,
        category: 'Boys Collection',
        name: 'Varsity Bomber Jacket',
        price: 4500,
        oldPrice: 5999,
        rating: 5.0,
        reviewCount: 28,
        inStock: true,
        stockCount: 8,
        isNew: true,
        isSale: false,
        description: 'Premium varsity bomber jacket with embroidered patches. Wool blend body with leather sleeves.',
        images: ['https://images.unsplash.com/photo-1548126032-079a0fb0099d?w=600&q=80'],
        sizes: ['S', 'M', 'L', 'XL'],
        colors: ['Black/White', 'Navy/Cream']
    },
    {
        id: 2,
        category: 'Boys Collection',
        name: 'Camo Cargo Pants',
        price: 3200,
        oldPrice: 3999,
        rating: 4.5,
        reviewCount: 16,
        inStock: true,
        stockCount: 12,
        isNew: false,
        isSale: true,
        description: 'Relaxed fit cargo pants in classic camo print. Multiple utility pockets and adjustable waist tabs.',
        images: ['https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=600&q=80'],
        sizes: ['28', '30', '32', '34', '36'],
        colors: ['Forest Camo', 'Desert Camo']
    },
    {
        id: 3,
        category: 'Boys Collection',
        name: 'Essential Hoodie',
        price: 2800,
        oldPrice: 3499,
        rating: 5.0,
        reviewCount: 42,
        inStock: true,
        stockCount: 3,
        isNew: false,
        isSale: false,
        description: 'Heavyweight cotton hoodie with embroidered PB logo. Oversized fit with kangaroo pocket.',
        images: ['https://images.unsplash.com/photo-1578768079052-aa76e52ff62e?w=600&q=80'],
        sizes: ['S', 'M', 'L', 'XL', 'XXL'],
        colors: ['Black', 'Grey', 'Cream', 'Navy']
    },
    {
        id: 4,
        category: 'Boys Collection',
        name: 'Distressed Denim Jacket',
        price: 5200,
        oldPrice: 6499,
        rating: 4.8,
        reviewCount: 19,
        inStock: true,
        stockCount: 6,
        isNew: true,
        isSale: false,
        description: 'Vintage wash denim jacket with distressed details. Point collar, button front, and chest pockets.',
        images: ['https://images.unsplash.com/photo-1601333144130-8cbb312386b6?w=600&q=80'],
        sizes: ['S', 'M', 'L', 'XL'],
        colors: ['Light Wash', 'Dark Wash']
    },
    {
        id: 5,
        category: 'Boys Collection',
        name: 'Graphic Print Tee',
        price: 1800,
        oldPrice: 2299,
        rating: 4.7,
        reviewCount: 35,
        inStock: true,
        stockCount: 25,
        isNew: false,
        isSale: false,
        description: '100% cotton t-shirt with exclusive PB graphic print. Regular fit with crew neck.',
        images: ['https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&q=80'],
        sizes: ['S', 'M', 'L', 'XL', 'XXL'],
        colors: ['White', 'Black', 'Sand']
    },
    {
        id: 6,
        category: 'Boys Collection',
        name: 'Ripped Slim Jeans',
        price: 3500,
        oldPrice: 4299,
        rating: 4.6,
        reviewCount: 22,
        inStock: true,
        stockCount: 4,
        isNew: false,
        isSale: true,
        description: 'Slim fit jeans with distressed rips and fading. Stretch denim for comfort and movement.',
        images: ['https://images.unsplash.com/photo-1555689502-c4b22d76c56f?w=600&q=80'],
        sizes: ['28', '30', '32', '34', '36'],
        colors: ['Blue', 'Black']
    },
    {
        id: 7,
        category: 'Footwear',
        name: 'Runner Pro Sneakers',
        price: 6500,
        oldPrice: 7999,
        rating: 5.0,
        reviewCount: 31,
        inStock: true,
        stockCount: 10,
        isNew: true,
        isSale: false,
        description: 'Performance running sneakers with responsive cushioning. Breathable mesh upper.',
        images: ['https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=600&q=80'],
        sizes: ['7', '8', '9', '10', '11', '12'],
        colors: ['Black/Red', 'White/Blue', 'Grey/Neon']
    },
    {
        id: 8,
        category: 'Footwear',
        name: 'Court Classic Low',
        price: 4800,
        oldPrice: 5999,
        rating: 4.8,
        reviewCount: 27,
        inStock: true,
        stockCount: 15,
        isNew: false,
        isSale: false,
        description: 'Timeless low-top court sneakers. Premium leather upper with perforated toe box.',
        images: ['https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=600&q=80'],
        sizes: ['7', '8', '9', '10', '11', '12'],
        colors: ['White', 'White/Green', 'White/Navy']
    },
    {
        id: 9,
        category: 'Footwear',
        name: 'Urban Hiker Boots',
        price: 7200,
        oldPrice: 8999,
        rating: 4.9,
        reviewCount: 14,
        inStock: true,
        stockCount: 5,
        isNew: true,
        isSale: true,
        description: 'Rugged hiker boots with modern urban styling. Water-resistant leather and durable lug sole.',
        images: ['https://images.unsplash.com/photo-1544966503-7cc5ac882d5f?w=600&q=80'],
        sizes: ['7', '8', '9', '10', '11'],
        colors: ['Tan', 'Black']
    },
    {
        id: 10,
        category: 'Footwear',
        name: 'Slide Sandals',
        price: 2200,
        oldPrice: 2799,
        rating: 4.5,
        reviewCount: 18,
        inStock: true,
        stockCount: 20,
        isNew: false,
        isSale: false,
        description: 'Comfort slide sandals with molded footbed. Perfect for post-workout or casual wear.',
        images: ['https://images.unsplash.com/photo-1531310197839-ccf54634509e?w=600&q=80'],
        sizes: ['7', '8', '9', '10', '11', '12'],
        colors: ['Black', 'Grey', 'Olive']
    },
    {
        id: 11,
        category: 'Accessories',
        name: 'PB Crossbody Bag',
        price: 3200,
        oldPrice: 3999,
        rating: 4.8,
        reviewCount: 23,
        inStock: true,
        stockCount: 7,
        isNew: true,
        isSale: false,
        description: 'Utility crossbody bag with multiple compartments. Durable nylon construction with PB branding.',
        images: ['https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&q=80'],
        sizes: ['One Size'],
        colors: ['Black', 'Camo', 'Tan']
    },
    {
        id: 12,
        category: 'Accessories',
        name: 'Logo Beanie',
        price: 1500,
        oldPrice: 1899,
        rating: 4.7,
        reviewCount: 15,
        inStock: true,
        stockCount: 12,
        isNew: false,
        isSale: false,
        description: 'Chunky knit beanie with embroidered PB logo. One size fits most with stretch fit.',
        images: ['https://images.unsplash.com/photo-1510598969022-c4c6c5d05769?w=600&q=80'],
        sizes: ['One Size'],
        colors: ['Black', 'Grey', 'Navy', 'Burgundy']
    },
    {
        id: 13,
        category: 'Accessories',
        name: 'Socks 3-Pack',
        price: 1800,
        oldPrice: 2299,
        rating: 4.6,
        reviewCount: 12,
        inStock: true,
        stockCount: 18,
        isNew: false,
        isSale: true,
        description: 'Cotton blend crew socks with contrast PB logo. Pack of 3 pairs.',
        images: ['https://images.unsplash.com/photo-1586350977771-b3b0abd50c82?w=600&q=80'],
        sizes: ['6-8', '9-11', '12-14'],
        colors: ['Black/White', 'White/Black', 'Mixed']
    },
    {
        id: 14,
        category: 'Accessories',
        name: 'Metal Dog Tag Necklace',
        price: 2200,
        oldPrice: 2799,
        rating: 4.4,
        reviewCount: 8,
        inStock: true,
        stockCount: 9,
        isNew: true,
        isSale: false,
        description: 'Stainless steel dog tag necklace with engraved PB logo. Adjustable chain length.',
        images: ['https://images.unsplash.com/photo-1599643477877-530eb83abc8e?w=600&q=80'],
        sizes: ['One Size'],
        colors: ['Silver', 'Black']
    },
    {
        id: 15,
        category: 'Accessories',
        name: 'Bucket Hat',
        price: 1900,
        oldPrice: 2399,
        rating: 4.5,
        reviewCount: 11,
        inStock: true,
        stockCount: 6,
        isNew: false,
        isSale: false,
        description: 'Classic bucket hat with PB embroidery. Lightweight cotton with ventilation eyelets.',
        images: ['https://images.unsplash.com/photo-1521369909029-2afed882baee?w=600&q=80'],
        sizes: ['S/M', 'L/XL'],
        colors: ['Black', 'Cream', 'Navy']
    },
    {
        id: 16,
        category: 'Sportswear',
        name: 'Training Shorts',
        price: 2200,
        oldPrice: 2799,
        rating: 4.7,
        reviewCount: 19,
        inStock: true,
        stockCount: 14,
        isNew: true,
        isSale: false,
        description: 'Lightweight training shorts with moisture-wicking fabric. Elastic waistband with drawcord.',
        images: ['https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSJkT1IDej5FV7-ZIDj2ttOSMqZzcnFuvm9cA&s'],
        sizes: ['S', 'M', 'L', 'XL'],
        colors: ['Black', 'Navy', 'Grey']
    },
    {
        id: 17,
        category: 'Sportswear',
        name: 'Compression Top',
        price: 2600,
        oldPrice: 3299,
        rating: 4.8,
        reviewCount: 14,
        inStock: true,
        stockCount: 11,
        isNew: false,
        isSale: true,
        description: 'Compression fit top with 4-way stretch. Breathable fabric with flatlock seams.',
        images: ['https://images.unsplash.com/photo-1532029837206-abbe2b7620e3?w=600&q=80'],
        sizes: ['S', 'M', 'L', 'XL', 'XXL'],
        colors: ['Black', 'White', 'Blue']
    },
    {
        id: 18,
        category: 'Sportswear',
        name: 'Track Jacket',
        price: 4200,
        oldPrice: 5299,
        rating: 4.9,
        reviewCount: 21,
        inStock: true,
        stockCount: 8,
        isNew: true,
        isSale: false,
        description: 'Retro-inspired track jacket with contrast taping. Full zip with stand collar.',
        images: ['https://images.unsplash.com/photo-1515664069236-68a74c369d97?w=600&q=80'],
        sizes: ['S', 'M', 'L', 'XL'],
        colors: ['Black/White', 'Navy/Red', 'Grey/Black']
    },
    {
        id: 19,
        category: 'Sportswear',
        name: 'Jogger Pants',
        price: 2900,
        oldPrice: 3699,
        rating: 4.6,
        reviewCount: 25,
        inStock: true,
        stockCount: 16,
        isNew: false,
        isSale: false,
        description: 'Slim fit joggers with tapered leg. Soft fleece interior and zippered pockets.',
        images: ['https://images.unsplash.com/photo-1552902865-b72c031ac5ea?w=600&q=80'],
        sizes: ['S', 'M', 'L', 'XL', 'XXL'],
        colors: ['Black', 'Grey', 'Navy']
    },
    {
        id: 20,
        category: 'Sportswear',
        name: 'Gym Duffel Bag',
        price: 3800,
        oldPrice: 4799,
        rating: 4.8,
        reviewCount: 17,
        inStock: true,
        stockCount: 5,
        isNew: true,
        isSale: true,
        description: 'Spacious duffel bag with shoe compartment. Durable polyester with reinforced stitching.',
        images: ['https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&q=80'],
        sizes: ['One Size'],
        colors: ['Black', 'Grey']
    }
];

// ═══════════════════════════════════════════════════════════════
// GLOBAL STATE
// ═══════════════════════════════════════════════════════════════

let cart = JSON.parse(localStorage.getItem('pbCart')) || [];
let wishlist = JSON.parse(localStorage.getItem('pbWishlist')) || [];
let currentView = 'grid';
let currentFilters = {
    category: 'all',
    maxPrice: 10000,
    inStockOnly: false,
    sort: 'default'
};

// ═══════════════════════════════════════════════════════════════
// UTILITY FUNCTIONS
// ═══════════════════════════════════════════════════════════════

function formatPrice(price) {
    return 'Rs. ' + price.toLocaleString();
}

function saveToLocalStorage() {
    localStorage.setItem('pbCart', JSON.stringify(cart));
    localStorage.setItem('pbWishlist', JSON.stringify(wishlist));
}

function showToast(message, isError = false) {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.classList.add('show');
    if (isError) toast.classList.add('err');
    else toast.classList.remove('err');

    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// ═══════════════════════════════════════════════════════════════
// PAGE NAVIGATION
// ═══════════════════════════════════════════════════════════════

function showPage(pageId) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.getElementById('page-' + pageId).classList.add('active');

    window.scrollTo(0, 0);

    // Load page-specific content
    if (pageId === 'home') {
        renderHomePage();
    } else if (pageId === 'shop') {
        renderShopPage();
    } else if (pageId === 'wishlist') {
        renderWishlistPage();
    } else if (pageId === 'cart') {
        renderCartPage();
    } else if (pageId === 'checkout') {
        renderCheckoutPage();
    }

    updateCartCount();
    updateWishlistDot();
}

function filterCat(category) {
    document.querySelectorAll('input[name="catFilter"]').forEach(radio => {
        if (radio.value === category) {
            radio.checked = true;
        }
    });
    currentFilters.category = category;
    showPage('shop');
}

// ═══════════════════════════════════════════════════════════════
// SEARCH FUNCTIONS
// ═══════════════════════════════════════════════════════════════

function toggleSearch() {
    const wrap = document.getElementById('searchBarWrap');
    const input = document.getElementById('searchInput');
    wrap.classList.toggle('open');
    if (wrap.classList.contains('open')) {
        input.focus();
    } else {
        input.value = '';
        document.getElementById('searchResults').innerHTML = '';
    }
}

function liveSearch(query) {
    const resultsDiv = document.getElementById('searchResults');
    if (!query || query.length < 2) {
        resultsDiv.innerHTML = '';
        return;
    }

    const filtered = products.filter(p =>
        p.name.toLowerCase().includes(query.toLowerCase()) ||
        p.category.toLowerCase().includes(query.toLowerCase())
    ).slice(0, 6);

    resultsDiv.innerHTML = filtered.map(p => `
    <div class="search-item" onclick="showProductModal(${p.id})">
      <img src="${p.images[0]}" alt="${p.name}"/>
      <div>
        <strong>${p.name}</strong>
        <span>${p.category} — ${formatPrice(p.price)}</span>
      </div>
    </div>
  `).join('');
}

// ═══════════════════════════════════════════════════════════════
// MOBILE MENU
// ═══════════════════════════════════════════════════════════════

function toggleMenu() {
    document.getElementById('navLinks').classList.toggle('mobile-open');
}

// ═══════════════════════════════════════════════════════════════
// PRODUCT CARD RENDERING
// ═══════════════════════════════════════════════════════════════

function renderProductCard(product) {
    const isWishlisted = wishlist.includes(product.id);
    const isInCart = cart.some(item => item.id === product.id);

    return `
    <div class="product-card">
      <div class="pc-img-wrap" onclick="showProductModal(${product.id})">
        <img src="${product.images[0]}" alt="${product.name}"/>
        ${product.isNew ? '<span class="pc-badge">NEW</span>' : ''}
        ${product.isSale ? '<span class="pc-badge sale">SALE</span>' : ''}
        ${product.stockCount < 5 && product.inStock ? '<span class="pc-low">Low Stock</span>' : ''}
        ${!product.inStock ? '<div class="pc-oos">SOLD OUT</div>' : ''}
        <div class="pc-hover-actions">
          <button class="pc-action-btn ${isWishlisted ? 'wishlisted' : ''}" onclick="toggleWishlist(${product.id})" title="Wishlist">❤</button>
        </div>
      </div>
      <div class="pc-info">
        <div class="pc-cat">${product.category}</div>
        <div class="pc-name" onclick="showProductModal(${product.id})">${product.name}</div>
        <div class="pc-stars">${'★'.repeat(Math.floor(product.rating))}${product.rating % 1 ? '½' : ''} <span>(${product.reviewCount})</span></div>
        <div class="pc-price-row">
          <span class="pc-price">${formatPrice(product.price)}</span>
          ${product.oldPrice ? `<span class="pc-old">${formatPrice(product.oldPrice)}</span>` : ''}
        </div>
        <button class="pc-add-btn ${isInCart ? 'added' : ''}" ${!product.inStock ? 'disabled' : ''} onclick="addToCart(${product.id})">
          ${!product.inStock ? 'Out of Stock' : (isInCart ? '✓ Added' : 'Add to Cart')}
        </button>
      </div>
    </div>
  `;
}

// ═══════════════════════════════════════════════════════════════
// HOME PAGE
// ═══════════════════════════════════════════════════════════════

function renderHomePage() {
  // Categories Grid
  const categories = [...new Set(products.map(p => p.category))];
  const catsGrid = document.getElementById('catsGrid');
  catsGrid.innerHTML = categories.map(cat => {
    const catProducts = products.filter(p => p.category === cat);
    const firstProduct = catProducts[0];
    return `
      <div class="cat-card" onclick="filterCat('${cat}')">
        <img src="${firstProduct.images[0]}" alt="${cat}"/>
        <div class="cat-card-content">
          <h3>${cat}</h3>
          <p>${catProducts.length} Products</p>
        </div>
      </div>
    `;
  }).join('');
  
  // Featured Products (first 4)
  const featuredGrid = document.getElementById('featuredGrid');
  featuredGrid.innerHTML = products.slice(0, 4).map(p => renderProductCard(p)).join('');
  
  // New Arrivals (last 4 with isNew flag)
  const newArrivals = products.filter(p => p.isNew).slice(0, 4);
  const newGrid = document.getElementById('newArrivalsGrid');
  newGrid.innerHTML = newArrivals.map(p => renderProductCard(p)).join('');
}

// ═══════════════════════════════════════════════════════════════
// SHOP PAGE
// ═══════════════════════════════════════════════════════════════

function applyFilters() {
  const categoryRadio = document.querySelector('input[name="catFilter"]:checked');
  currentFilters.category = categoryRadio ? categoryRadio.value : 'all';
  currentFilters.maxPrice = parseInt(document.getElementById('priceRange').value);
  currentFilters.inStockOnly = document.getElementById('inStockOnly').checked;
  currentFilters.sort = document.getElementById('sortSelect').value;
  
  renderShopPage();
}

function resetFilters() {
  document.querySelector('input[value="all"]').checked = true;
  document.getElementById('priceRange').value = 10000;
  document.getElementById('prMax').textContent = 'Rs. 10,000';
  document.getElementById('inStockOnly').checked = false;
  document.getElementById('sortSelect').value = 'default';
  currentFilters = { category: 'all', maxPrice: 10000, inStockOnly: false, sort: 'default' };
  renderShopPage();
}

function setView(view) {
  currentView = view;
  document.getElementById('viewGrid').classList.toggle('active', view === 'grid');
  document.getElementById('viewList').classList.toggle('active', view === 'list');
  renderShopPage();
}

function renderShopPage() {
  let filtered = [...products];
  
  // Filter by category
  if (currentFilters.category !== 'all') {
    filtered = filtered.filter(p => p.category === currentFilters.category);
  }
  
  // Filter by price
  filtered = filtered.filter(p => p.price <= currentFilters.maxPrice);
  
  // Filter by stock
  if (currentFilters.inStockOnly) {
    filtered = filtered.filter(p => p.inStock);
  }
  
  // Sort
  switch(currentFilters.sort) {
    case 'price-asc':
      filtered.sort((a, b) => a.price - b.price);
      break;
    case 'price-desc':
      filtered.sort((a, b) => b.price - a.price);
      break;
    case 'rating':
      filtered.sort((a, b) => b.rating - a.rating);
      break;
    case 'name':
      filtered.sort((a, b) => a.name.localeCompare(b.name));
      break;
  }
  
  // Update count
  document.getElementById('shopCount').textContent = filtered.length;
  document.getElementById('resultCount').textContent = `${filtered.length} product${filtered.length !== 1 ? 's' : ''}`;
  
  // Render grid
  const grid = document.getElementById('shopGrid');
  grid.className = currentView === 'grid' ? 'products-grid' : 'shop-grid list-view';
  grid.innerHTML = filtered.map(p => renderProductCard(p)).join('');
}

// ═══════════════════════════════════════════════════════════════
// WISHLIST
// ═══════════════════════════════════════════════════════════════

function toggleWishlist(productId) {
  const index = wishlist.indexOf(productId);
  if (index > -1) {
    wishlist.splice(index, 1);
    showToast('Removed from wishlist');
  } else {
    wishlist.push(productId);
    showToast('Added to wishlist ❤');
  }
  saveToLocalStorage();
  updateWishlistDot();
  
  // Refresh current page if it's wishlist or home/shop
  const activePage = document.querySelector('.page.active');
  if (activePage.id === 'page-wishlist') {
    renderWishlistPage();
  } else if (activePage.id === 'page-home') {
    renderHomePage();
  } else if (activePage.id === 'page-shop') {
    renderShopPage();
  }
}

function updateWishlistDot() {
  const dot = document.getElementById('wishDot');
  dot.style.display = wishlist.length > 0 ? 'block' : 'none';
}

function renderWishlistPage() {
  const wishlistProducts = products.filter(p => wishlist.includes(p.id));
  const grid = document.getElementById('wishlistGrid');
  const empty = document.getElementById('wishlistEmpty');
  
  if (wishlistProducts.length === 0) {
    grid.innerHTML = '';
    empty.style.display = 'block';
  } else {
    empty.style.display = 'none';
    grid.innerHTML = wishlistProducts.map(p => renderProductCard(p)).join('');
  }
}

// ═══════════════════════════════════════════════════════════════
// CART
// ═══════════════════════════════════════════════════════════════

function addToCart(productId) {
  const product = products.find(p => p.id === productId);
  if (!product || !product.inStock) return;
  
  const existing = cart.find(item => item.id === productId);
  if (existing) {
    existing.quantity++;
  } else {
    cart.push({ id: productId, quantity: 1 });
  }
  
  saveToLocalStorage();
  updateCartCount();
  showToast(`Added ${product.name} to cart`);
  
  // Refresh UI
  const activePage = document.querySelector('.page.active');
  if (activePage.id === 'page-home') renderHomePage();
  else if (activePage.id === 'page-shop') renderShopPage();
  else if (activePage.id === 'page-cart') renderCartPage();
}

function updateCartQuantity(productId, delta) {
  const item = cart.find(i => i.id === productId);
  if (!item) return;
  
  item.quantity += delta;
  if (item.quantity <= 0) {
    removeFromCart(productId);
  } else {
    saveToLocalStorage();
    updateCartCount();
    renderCartPage();
  }
}

function removeFromCart(productId) {
  cart = cart.filter(i => i.id !== productId);
  saveToLocalStorage();
  updateCartCount();
  renderCartPage();
  showToast('Item removed from cart');
}

function updateCartCount() {
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);
  document.getElementById('cartCount').textContent = count;
}

function getCartTotal() {
  return cart.reduce((sum, item) => {
    const product = products.find(p => p.id === item.id);
    return sum + (product ? product.price * item.quantity : 0);
  }, 0);
}

function renderCartPage() {
  const itemsWrap = document.getElementById('cartItemsWrap');
  const summaryWrap = document.getElementById('cartSummaryWrap');
  
  if (cart.length === 0) {
    itemsWrap.innerHTML = `
      <div class="empty-state full">
        <div class="empty-icon">🛒</div>
        <p>Your basket is empty.</p>
        <button class="btn-gold" onclick="showPage('shop')">Start Shopping</button>
      </div>
    `;
    summaryWrap.innerHTML = '';
    return;
  }
  
  const subtotal = getCartTotal();
  const shipping = subtotal >= 5000 ? 0 : 500;
  const total = subtotal + shipping;
  const freeShipRemaining = Math.max(0, 5000 - subtotal);
  const progressPercent = Math.min(100, (subtotal / 5000) * 100);
  
  itemsWrap.innerHTML = cart.map(item => {
    const product = products.find(p => p.id === item.id);
    if (!product) return '';
    return `
      <div class="cart-item">
        <img src="${product.images[0]}" alt="${product.name}" onclick="showProductModal(${product.id})"/>
        <div class="cart-item-info">
          <div class="cart-item-cat">${product.category}</div>
          <div class="cart-item-name" onclick="showProductModal(${product.id})">${product.name}</div>
          <div class="cart-item-price">${formatPrice(product.price)}</div>
        </div>
        <div class="cart-item-qty">
          <button onclick="updateCartQuantity(${product.id}, -1)">−</button>
          <span>${item.quantity}</span>
          <button onclick="updateCartQuantity(${product.id}, 1)">+</button>
        </div>
        <div class="cart-item-total">${formatPrice(product.price * item.quantity)}</div>
        <button class="cart-item-remove" onclick="removeFromCart(${product.id})">✕</button>
      </div>
    `;
  }).join('');
  
  summaryWrap.innerHTML = `
    <h3>Order Summary</h3>
    <div class="summary-row"><span>Subtotal</span><span>${formatPrice(subtotal)}</span></div>
    <div class="summary-row"><span>Shipping</span><span class="${shipping === 0 ? 'green' : ''}">${shipping === 0 ? 'FREE' : formatPrice(shipping)}</span></div>
    ${freeShipRemaining > 0 ? `
      <div class="free-ship-progress">
        <div class="free-ship-bar" style="width:${progressPercent}%"></div>
      </div>
      <div class="summary-row"><span></span><span class="green">Add ${formatPrice(freeShipRemaining)} for FREE shipping!</span></div>
    ` : ''}
    <div class="summary-row total"><span>Total</span><span>${formatPrice(total)}</span></div>
    <button class="btn-gold full-w" style="margin-top:20px" onclick="showPage('checkout')">Proceed to Checkout →</button>
  `;
}

// ═══════════════════════════════════════════════════════════════
// CHECKOUT
// ═══════════════════════════════════════════════════════════════

function renderCheckoutPage() {
  if (cart.length === 0) {
    showToast('Your cart is empty!', true);
    showPage('cart');
    return;
  }
  
  const subtotal = getCartTotal();
  const shipping = subtotal >= 5000 ? 0 : 500;
  const total = subtotal + shipping;
  
  document.getElementById('checkoutSummary').innerHTML = `
    <h3>Order Summary</h3>
    ${cart.map(item => {
      const product = products.find(p => p.id === item.id);
      return product ? `
        <div class="co-mini">
          <img src="${product.images[0]}" alt="${product.name}"/>
          <div><p>${product.name}</p><span>Qty: ${item.quantity}</span></div>
          <span>${formatPrice(product.price * item.quantity)}</span>
        </div>
      ` : '';
    }).join('')}
    <div class="summary-row"><span>Subtotal</span><span>${formatPrice(subtotal)}</span></div>
    <div class="summary-row"><span>Shipping</span><span>${shipping === 0 ? 'FREE' : formatPrice(shipping)}</span></div>
    <div class="summary-row total"><span>Total</span><span>${formatPrice(total)}</span></div>
  `;
  
  // Reset steps
  goStep(1);
}

function goStep(step) {
  document.querySelectorAll('.checkout-step').forEach((s, i) => {
    s.style.display = i + 1 === step ? 'block' : 'none';
  });
  
  document.querySelectorAll('.step').forEach((s, i) => {
    s.classList.toggle('active', i + 1 <= step);
  });
  
  if (step === 3) {
    renderOrderReview();
  }
}

function renderOrderReview() {
  const firstName = document.getElementById('firstName').value || 'Guest';
  const lastName = document.getElementById('lastName').value || '';
  const email = document.getElementById('email').value || 'Not provided';
  const phone = document.getElementById('phone').value || 'Not provided';
  const address = document.getElementById('address').value || 'Not provided';
  const city = document.getElementById('city').value || 'Not provided';
  
  const subtotal = getCartTotal();
  const shipping = subtotal >= 5000 ? 0 : 500;
  const total = subtotal + shipping;
  
  document.getElementById('orderReview').innerHTML = `
    <div class="review-line"><span>Name</span><span>${firstName} ${lastName}</span></div>
    <div class="review-line"><span>Email</span><span>${email}</span></div>
    <div class="review-line"><span>Phone</span><span>${phone}</span></div>
    <div class="review-line"><span>Address</span><span>${address}, ${city}</span></div>
    <div class="review-line"><span>Items (${cart.reduce((s,i) => s + i.quantity, 0)})</span><span>${formatPrice(subtotal)}</span></div>
    <div class="review-line"><span>Shipping</span><span>${shipping === 0 ? 'FREE' : formatPrice(shipping)}</span></div>
    <div class="review-line total"><span>Total</span><span>${formatPrice(total)}</span></div>
  `;
}

function fmtCard(input) {
  input.value = input.value.replace(/\D/g, '').replace(/(.{4})/g, '$1 ').trim();
}

function fmtExp(input) {
  input.value = input.value.replace(/\D/g, '').replace(/(.{2})/, '$1/').substring(0, 5);
}

function placeOrder() {
    const firstName = document.getElementById('firstName').value;
    const lastName  = document.getElementById('lastName').value;
    const email     = document.getElementById('email').value;
    const phone     = document.getElementById('phone').value;
    const address   = document.getElementById('address').value;
    const city      = document.getElementById('city').value;

    const subtotal = getCartTotal();
    const shipping = subtotal >= 5000 ? 0 : 500;
    const total    = subtotal + shipping;

    const payload = {
        customer: { firstName, lastName, email, phone, address, city },
        items: cart.map(item => {
            const p = products.find(x => x.id === item.id);
            return { id: item.id, name: p.name, quantity: item.quantity, price: p.price };
        }),
        subtotal,
        shipping,
        total
    };

    fetch('http://localhost:3001/api/orders', {
        method : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body   : JSON.stringify(payload)
    })
    .then(res => res.json())
    .then(data => {
        if (data.error) { showToast(data.error, true); return; }

        document.getElementById('sName').textContent = firstName || 'Guest';
        document.getElementById('sRef').textContent  = data.ref;

        const itemsHtml = cart.map(item => {
            const p = products.find(x => x.id === item.id);
            return p ? `
                <div class="success-row">
                    <img src="${p.images[0]}" alt="${p.name}"/>
                    <span>${p.name} × ${item.quantity}</span>
                    <span>Rs. ${(p.price * item.quantity).toLocaleString()}</span>
                </div>
            ` : '';
        }).join('');

        document.getElementById('sItems').innerHTML = itemsHtml +
            `<div class="success-total">Total: Rs. ${total.toLocaleString()}</div>`;

        clearCart();
        showPage('success');
    })
    .catch(() => showToast('Could not connect to server.', true));
}

function clearCart() {
  cart = [];
  saveToLocalStorage();
  updateCartCount();
}

// ═══════════════════════════════════════════════════════════════
// PRODUCT MODAL
// ═══════════════════════════════════════════════════════════════

function showProductModal(productId) {
  const product = products.find(p => p.id === productId);
  if (!product) return;
  
  const isWishlisted = wishlist.includes(productId);
  const isInCart = cart.some(item => item.id === productId);
  
  document.getElementById('modalInner').innerHTML = `
    <div class="product-detail-layout">
      <div class="pd-gallery">
        <div class="pd-main-img">
          <img src="${product.images[0]}" alt="${product.name}"/>
        </div>
      </div>
      <div class="pd-info">
        <div class="pc-cat">${product.category}</div>
        <h2 class="pd-name">${product.name}</h2>
        <div class="pd-rating">${'★'.repeat(Math.floor(product.rating))}${product.rating % 1 ? '½' : ''} <span>(${product.reviewCount} reviews)</span></div>
        <div class="pd-price-wrap">
          <span class="pd-price">${formatPrice(product.price)}</span>
          ${product.oldPrice ? `<span class="pd-old">${formatPrice(product.oldPrice)}</span>` : ''}
          ${product.isSale ? '<span class="pd-disc">SALE</span>' : ''}
        </div>
        <p class="pd-desc">${product.description}</p>
        
        ${product.sizes ? `
          <div class="pd-attr">
            <div>
              <span class="pd-attr-label">Size</span>
              <div class="size-btns">
                ${product.sizes.map(s => `<button class="size-btn">${s}</button>`).join('')}
              </div>
            </div>
            ${product.colors ? `
              <div>
                <span class="pd-attr-label">Color</span>
                <div class="color-btns">
                  ${product.colors.map(c => `<button class="color-tag">${c}</button>`).join('')}
                </div>
              </div>
            ` : ''}
          </div>
        ` : ''}
        
        <div class="pd-stock ${product.stockCount < 5 ? 'low' : ''}">
          ${product.inStock ? `✓ In Stock${product.stockCount < 5 ? ' — Low Stock' : ''}` : '✕ Out of Stock'}
        </div>
        
        <div class="pd-btns">
          <button class="btn-gold pd-add" ${!product.inStock ? 'disabled' : ''} onclick="addToCart(${product.id}); closeModal()">
            ${!product.inStock ? 'Out of Stock' : (isInCart ? '✓ Added to Cart' : 'Add to Cart')}
          </button>
          <button class="btn-wish ${isWishlisted ? 'active' : ''}" onclick="toggleWishlist(${product.id}); this.classList.toggle('active')">❤</button>
        </div>
        
        <div class="pd-meta">
          <span>🚚 Free delivery on orders over Rs. 5,000</span>
          <span>🔄 7-day easy returns</span>
        </div>
      </div>
    </div>
  `;
  
  // Add click handlers for size/color buttons
  document.querySelectorAll('.size-btn').forEach(btn => {
    btn.addEventListener('click', function() {
      document.querySelectorAll('.size-btn').forEach(b => b.classList.remove('selected'));
      this.classList.add('selected');
    });
  });
  
  document.querySelectorAll('.color-tag').forEach(btn => {
    btn.addEventListener('click', function() {
      document.querySelectorAll('.color-tag').forEach(b => b.classList.remove('selected'));
      this.classList.add('selected');
    });
  });
  
  document.getElementById('modalBg').classList.add('open');
}

function closeModal() {
  document.getElementById('modalBg').classList.remove('open');
}

// ═══════════════════════════════════════════════════════════════
// CONTACT FORM
// ═══════════════════════════════════════════════════════════════

function sendContact() {
  const name = document.getElementById('cName').value;
  const email = document.getElementById('cEmail').value;
  const subject = document.getElementById('cSubject').value;
  const message = document.getElementById('cMsg').value;
  
  if (!name || !email || !message) {
    showToast('Please fill in all required fields', true);
    return;
  }
  
  showToast('Message sent! We\'ll get back to you soon.');
  document.getElementById('cName').value = '';
  document.getElementById('cEmail').value = '';
  document.getElementById('cSubject').value = '';
  document.getElementById('cMsg').value = '';
}

// ═══════════════════════════════════════════════════════════════
// INITIALIZATION
// ═══════════════════════════════════════════════════════════════

document.addEventListener('DOMContentLoaded', function() {
  renderHomePage();
  updateCartCount();
  updateWishlistDot();
  
  // Close mobile menu on link click
  document.querySelectorAll('.nl').forEach(link => {
    link.addEventListener('click', () => {
      document.getElementById('navLinks').classList.remove('mobile-open');
    });
  });
  
  // Navbar scroll effect
  window.addEventListener('scroll', () => {
    const navbar = document.getElementById('navbar');
    if (window.scrollY > 10) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });
  
  // Close search on escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      const searchWrap = document.getElementById('searchBarWrap');
      if (searchWrap.classList.contains('open')) {
        toggleSearch();
      }
      closeModal();
    }
  });
  
  // Close modal on background click
  document.getElementById('modalBg').addEventListener('click', closeModal);
});