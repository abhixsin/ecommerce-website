/* ==========================================================================
   KOVA Studio — E-Commerce Storefront Logic
   ========================================================================== */

(() => {
  'use strict';

  const STORAGE_KEYS = {
    cart: 'kova_cart_v1',
    wishlist: 'kova_wishlist_v1',
    promo: 'kova_promo_v1',
  };

  const PROMO_CODES = {
    SAVE10: { rate: 0.1, label: '10' },
    WELCOME15: { rate: 0.15, label: '15' },
  };

  const FREE_SHIPPING_THRESHOLD = 150;
  const FLAT_SHIPPING_FEE = 12;

  const PRODUCTS = [
    {
      id: 'aether-anc-headphones',
      name: 'Aether ANC Studio Headphones',
      category: 'Audio',
      price: 279,
      originalPrice: 329,
      rating: 4.9,
      reviewCount: 318,
      badge: 'Best Seller',
      badgeType: 'default',
      shortDesc: 'Hybrid active noise cancellation with 40mm planar drivers and 48-hour battery life.',
      description:
        'Precision-tuned over-ear studio headphones crafted from CNC-machined aluminum and breathable memory-foam earpads. Features adaptive hybrid ANC, lossless USB-C audio, and seamless multipoint Bluetooth 5.3.',
      specs: [
        '40mm custom planar magnetic drivers',
        'Up to 48 hours playback (ANC on)',
        'USB-C lossless 24-bit/96kHz DAC mode',
        'Weight: 265g with replaceable pads',
      ],
      variants: [
        { name: 'Obsidian Slate', color: '#1F2937' },
        { name: 'Cobalt Blue', color: '#2563EB' },
        { name: 'Silver Mist', color: '#9CA3AF' },
      ],
      artType: 'headphones',
    },
    {
      id: 'keyframe-75-keyboard',
      name: 'Keyframe 75% Mechanical Keyboard',
      category: 'Workspace',
      price: 189,
      originalPrice: null,
      rating: 4.8,
      reviewCount: 214,
      badge: 'New',
      badgeType: 'new',
      shortDesc: 'Gasket-mounted aluminum wireless keyboard with hot-swappable tactile switches.',
      description:
        'Built for quiet, crisp typing across macOS and Windows. Features a bead-blasted 6063 aluminum chassis, triple-mode connectivity (2.4GHz, Bluetooth, USB-C), and a knurled rotary volume encoder.',
      specs: [
        '75% compact ANSI layout (84 keys + knob)',
        'Hot-swappable 5-pin PCB & PBT keycaps',
        '4000mAh battery (up to 180h backlight off)',
        'QMK / VIA programmable keymaps',
      ],
      variants: [
        { name: 'Graphite Charcoal', color: '#374151' },
        { name: 'Chalk White', color: '#D1D5DB' },
        { name: 'Electric Indigo', color: '#4F46E5' },
      ],
      artType: 'keyboard',
    },
    {
      id: 'chronos-titanium-watch',
      name: 'Chronos S2 Titanium Watch',
      category: 'Wearables',
      price: 349,
      originalPrice: 399,
      rating: 4.9,
      reviewCount: 164,
      badge: 'Save 13%',
      badgeType: 'sale',
      shortDesc: 'Sapphire AMOLED fitness & recovery smartwatch in a brushed Grade-5 titanium case.',
      description:
        'A refined daily timepiece with dual-frequency GPS, continuous HRV and sleep staging, and 10-day battery endurance. Sealed to 5ATM with an anti-reflective sapphire crystal display.',
      specs: [
        '1.43" 466x466 Sapphire AMOLED (1000 nits)',
        'Grade-5 brushed titanium bezel (44mm)',
        'Dual-band L1+L5 GNSS & optical heart sensor',
        '10-day battery life with magnetic fast charge',
      ],
      variants: [
        { name: 'Raw Titanium', color: '#6B7280' },
        { name: 'Midnight Black', color: '#111827' },
        { name: 'Alpine Olive', color: '#4D7C0F' },
      ],
      artType: 'watch',
    },
    {
      id: 'monolith-desk-speaker',
      name: 'Monolith Desktop Reference Speaker',
      category: 'Audio',
      price: 229,
      originalPrice: null,
      rating: 4.7,
      reviewCount: 142,
      badge: null,
      badgeType: 'default',
      shortDesc: 'Compact acoustic monitor with room-tuning DSP, AirPlay 2, and optical input.',
      description:
        'Designed for minimalist desks without sacrificing low-end authority. Houses a 3.5-inch woven Kevlar woofer and silk-dome tweeter driven by dual Class-D amplifiers.',
      specs: [
        '60W RMS bi-amplified Class-D architecture',
        'Frequency response: 48Hz – 22kHz',
        'USB-C DAC, Optical TOSLINK, Bluetooth 5.3',
        'Acoustic silicone isolation base included',
      ],
      variants: [
        { name: 'Matte Black', color: '#18181B' },
        { name: 'Warm Stone', color: '#A8A29E' },
      ],
      artType: 'speaker',
    },
    {
      id: 'lumina-task-bar',
      name: 'Lumina Asymmetric Desk Light',
      category: 'Workspace',
      price: 119,
      originalPrice: 139,
      rating: 4.8,
      reviewCount: 289,
      badge: 'Best Seller',
      badgeType: 'default',
      shortDesc: 'Zero-glare CRI 97+ monitor light bar with wireless aluminum dimmer puck.',
      description:
        'Illuminates your desk surface evenly without casting reflections on your screen. Adjust color temperature smoothly from warm 2700K evening light to crisp 6500K daylight.',
      specs: [
        'CRI Ra > 97 full-spectrum LED array',
        'Asymmetric optical lens (zero screen glare)',
        '2700K – 6500K stepless dimming via wireless puck',
        'USB-C powered, fits monitors 0.4" – 2.2" thick',
      ],
      variants: [
        { name: 'Anodized Space Gray', color: '#4B5563' },
        { name: 'Silver Aluminum', color: '#94A3B8' },
      ],
      artType: 'lamp',
    },
    {
      id: 'vault-nvme-ssd',
      name: 'Vault 2TB Rugged Portable SSD',
      category: 'Accessories',
      price: 169,
      originalPrice: 199,
      rating: 4.9,
      reviewCount: 412,
      badge: 'Save 15%',
      badgeType: 'sale',
      shortDesc: 'USB 3.2 Gen 2x2 NVMe storage delivering 2,000 MB/s in an IP67 finned shell.',
      description:
        'Edit 4K ProRes footage directly off the drive. Finned aluminum heatsink dissipates heat silently while an IP67 seal protects against dust, rain, and 2-meter drops.',
      specs: [
        '2TB capacity · Up to 2,000 MB/s read/write',
        'USB-C 20Gbps (braided C-to-C cable included)',
        'IP67 water/dust resistance & 2m drop rating',
        'Hardware AES-256 encryption support',
      ],
      variants: [
        { name: 'Cobalt Armor', color: '#1D4ED8' },
        { name: 'Stealth Black', color: '#1F2937' },
        { name: 'Signal Amber', color: '#D97706' },
      ],
      artType: 'ssd',
    },
    {
      id: 'glide-ergo-mouse',
      name: 'Glide Pro Ergonomic Mouse',
      category: 'Workspace',
      price: 99,
      originalPrice: null,
      rating: 4.6,
      reviewCount: 195,
      badge: null,
      badgeType: 'default',
      shortDesc: 'Sculpted 8K DPI wireless mouse with magnetic flywheel scroll and quiet switches.',
      description:
        'Engineered to keep your wrist in a natural resting posture through long coding or design sprints. Features an anodized thumb wheel and multi-device pairing for up to 3 hosts.',
      specs: [
        '8,000 DPI glass-tracking optical sensor',
        'MagSpeed electromagnetic scroll wheel',
        '70-day battery with USB-C quick charge',
        'Pairs with 3 devices via Bluetooth or Bolt',
      ],
      variants: [
        { name: 'Graphite', color: '#374151' },
        { name: 'Pale Sand', color: '#D6D3D1' },
      ],
      artType: 'mouse',
    },
    {
      id: 'pulse-open-earbuds',
      name: 'Pulse Pro True Wireless Earbuds',
      category: 'Audio',
      price: 149,
      originalPrice: 179,
      rating: 4.5,
      reviewCount: 230,
      badge: 'Save 17%',
      badgeType: 'sale',
      shortDesc: 'Pocket-sized ANC earbuds with adaptive transparency and wireless charging case.',
      description:
        'Featherlight 4.6g earbuds featuring 11mm dynamic drivers, six-microphone call clarity, and IPX5 sweat resistance for commutes and workouts.',
      specs: [
        '11mm titanium-coated dynamic drivers',
        '32 hours total playback with Qi charging case',
        '6-mic beamforming AI wind reduction',
        'IPX5 water and sweat resistant',
      ],
      variants: [
        { name: 'Glacier White', color: '#E5E7EB' },
        { name: 'Deep Navy', color: '#1E3A8A' },
        { name: 'Carbon', color: '#111827' },
      ],
      artType: 'earbuds',
    },
    {
      id: 'magstack-3in1-charger',
      name: 'MagStack 3-in-1 Qi2 Dock',
      category: 'Accessories',
      price: 109,
      originalPrice: null,
      rating: 4.7,
      reviewCount: 158,
      badge: 'New',
      badgeType: 'new',
      shortDesc: 'Weighted stainless-steel 15W Qi2 stand for phone, watch, and wireless earbuds.',
      description:
        'Clears cable clutter from your nightstand or desk. Certified 15W Qi2 magnetic alignment snaps your phone securely in portrait or StandBy landscape mode.',
      specs: [
        '15W certified Qi2 magnetic fast wireless pad',
        'Dedicated fast-charge watch puck & 5W bud base',
        'CNC zinc-alloy arm with weighted non-slip base',
        'Includes 35W GaN USB-C power adapter',
      ],
      variants: [
        { name: 'Space Gray', color: '#4B5563' },
        { name: 'Brushed Silver', color: '#CBD5E1' },
      ],
      artType: 'charger',
    },
    {
      id: 'nexus-thunderbolt-hub',
      name: 'Nexus 10-in-1 USB-C Pro Hub',
      category: 'Accessories',
      price: 89,
      originalPrice: null,
      rating: 4.6,
      reviewCount: 276,
      badge: null,
      badgeType: 'default',
      shortDesc: 'Dual 4K60 HDMI, 2.5GbE Ethernet, UHS-II SD reader, and 100W PD passthrough.',
      description:
        'Turn a single laptop USB-C port into a full studio workstation. Machined aluminum enclosure stays cool under sustained multi-display and NVMe transfers.',
      specs: [
        '2x HDMI 2.0 (up to Dual 4K @ 60Hz)',
        '100W USB-C Power Delivery input (85W host)',
        '2.5Gbps Ethernet + UHS-II SD/microSD slots',
        '3x USB-A 10Gbps + 1x USB-C data port',
      ],
      variants: [
        { name: 'Slate Gray', color: '#334155' },
        { name: 'Silver', color: '#9CA3AF' },
      ],
      artType: 'hub',
    },
    {
      id: 'halo-recovery-band',
      name: 'Halo Screenless Recovery Band',
      category: 'Wearables',
      price: 159,
      originalPrice: null,
      rating: 4.4,
      reviewCount: 109,
      badge: null,
      badgeType: 'default',
      shortDesc: 'Minimal screen-free biometric strap tracking strain, HRV, and sleep temperature.',
      description:
        'Wear it on your wrist or bicep without notification fatigue. Captures continuous biometric telemetry for 14 days on a single slide-on battery pack charge.',
      specs: [
        '24/7 PPG heart rate, HRV, and skin temp',
        '14-day battery with slide-on wireless pack',
        '10ATM waterproof knit breathable band',
        'Zero screens, zero subscription required',
      ],
      variants: [
        { name: 'Charcoal Knit', color: '#1F2937' },
        { name: 'Ocean Cobalt', color: '#2563EB' },
        { name: 'Terracotta', color: '#B45309' },
      ],
      artType: 'band',
    },
    {
      id: 'nomad-tech-sling',
      name: 'Nomad Weatherproof Tech Sling',
      category: 'Accessories',
      price: 79,
      originalPrice: 95,
      rating: 4.8,
      reviewCount: 187,
      badge: 'Best Seller',
      badgeType: 'default',
      shortDesc: '6L recycled ripstop sling with magnetic buckle, padded tablet sleeve, and cable pass.',
      description:
        'Organizes your tablet, headphones, power bank, and daily carry in an accordion layout that stays slim when lightly packed and expands effortlessly when needed.',
      specs: [
        '6L capacity · Fits up to 11" tablet',
        '840D recycled carbonate-coated ripstop',
        'YKK AquaGuard zippers & Fidlock V-buckle',
        'Microfiber-lined sunglass & lens pocket',
      ],
      variants: [
        { name: 'Matte Black', color: '#111827' },
        { name: 'Storm Navy', color: '#1E40AF' },
        { name: 'Forest Moss', color: '#3F6212' },
      ],
      artType: 'sling',
    },
  ];

  /* ------------------------------------------------------------------------
     State
     ------------------------------------------------------------------------ */
  const state = {
    filters: {
      category: 'all',
      maxPrice: 400,
      minRating: 0,
      search: '',
      sort: 'featured',
    },
    cart: loadStorage(STORAGE_KEYS.cart, []),
    wishlist: loadStorage(STORAGE_KEYS.wishlist, []),
    promoCode: loadStorage(STORAGE_KEYS.promo, ''),
    quickView: {
      productId: null,
      variantIndex: 0,
    },
    paymentMethod: 'card',
    lastFocusedElement: null,
  };

  /* ------------------------------------------------------------------------
     DOM References
     ------------------------------------------------------------------------ */
  const els = {
    searchInput: document.getElementById('searchInput'),
    clearSearchBtn: document.getElementById('clearSearchBtn'),
    navLinks: document.querySelectorAll('[data-nav-category]'),
    categoryPills: document.querySelectorAll('#categoryFilterGroup .filter-pill'),
    priceRange: document.getElementById('priceRange'),
    priceValueLabel: document.getElementById('priceValueLabel'),
    ratingRadios: document.querySelectorAll('input[name="minRating"]'),
    sortSelect: document.getElementById('sortSelect'),
    resultsCount: document.getElementById('resultsCount'),
    activeFilterChips: document.getElementById('activeFilterChips'),
    productGrid: document.getElementById('productGrid'),
    emptyState: document.getElementById('emptyState'),
    resetFiltersBtn: document.getElementById('resetFiltersBtn'),
    emptyResetBtn: document.getElementById('emptyResetBtn'),
    mobileFilterToggle: document.getElementById('mobileFilterToggle'),
    filtersSidebar: document.getElementById('filtersSidebar'),
    heroAudioBtn: document.getElementById('heroAudioBtn'),
    wishlistBtn: document.getElementById('wishlistBtn'),
    wishlistBadge: document.getElementById('wishlistBadge'),
    cartBtn: document.getElementById('cartBtn'),
    cartBadge: document.getElementById('cartBadge'),
    overlayBackdrop: document.getElementById('overlayBackdrop'),
    // Quick view
    quickViewModal: document.getElementById('quickViewModal'),
    qvMedia: document.getElementById('qvMedia'),
    qvCategory: document.getElementById('qvCategory'),
    qvBadge: document.getElementById('qvBadge'),
    qvTitle: document.getElementById('qvTitle'),
    qvRating: document.getElementById('qvRating'),
    qvPrice: document.getElementById('qvPrice'),
    qvOriginalPrice: document.getElementById('qvOriginalPrice'),
    qvDescription: document.getElementById('qvDescription'),
    qvSelectedVariantName: document.getElementById('qvSelectedVariantName'),
    qvSwatches: document.getElementById('qvSwatches'),
    qvSpecsList: document.getElementById('qvSpecsList'),
    qvAddToCartBtn: document.getElementById('qvAddToCartBtn'),
    qvWishlistBtn: document.getElementById('qvWishlistBtn'),
    qvWishlistIcon: document.getElementById('qvWishlistIcon'),
    qvWishlistText: document.getElementById('qvWishlistText'),
    // Cart drawer
    cartDrawer: document.getElementById('cartDrawer'),
    cartDrawerCount: document.getElementById('cartDrawerCount'),
    cartItemsContainer: document.getElementById('cartItemsContainer'),
    cartFooter: document.getElementById('cartFooter'),
    promoForm: document.getElementById('promoForm'),
    promoInput: document.getElementById('promoInput'),
    promoAppliedRow: document.getElementById('promoAppliedRow'),
    promoAppliedCode: document.getElementById('promoAppliedCode'),
    promoDiscountPct: document.getElementById('promoDiscountPct'),
    removePromoBtn: document.getElementById('removePromoBtn'),
    promoFeedback: document.getElementById('promoFeedback'),
    cartSubtotal: document.getElementById('cartSubtotal'),
    cartDiscountRow: document.getElementById('cartDiscountRow'),
    cartDiscount: document.getElementById('cartDiscount'),
    cartShipping: document.getElementById('cartShipping'),
    cartTotal: document.getElementById('cartTotal'),
    checkoutOpenBtn: document.getElementById('checkoutOpenBtn'),
    // Wishlist drawer
    wishlistDrawer: document.getElementById('wishlistDrawer'),
    wishlistDrawerCount: document.getElementById('wishlistDrawerCount'),
    wishlistItemsContainer: document.getElementById('wishlistItemsContainer'),
    // Checkout modal
    checkoutModal: document.getElementById('checkoutModal'),
    checkoutFormView: document.getElementById('checkoutFormView'),
    checkoutReceiptView: document.getElementById('checkoutReceiptView'),
    checkoutForm: document.getElementById('checkoutForm'),
    paymentTabs: document.querySelectorAll('[data-payment-tab]'),
    paymentPanelCard: document.getElementById('paymentPanelCard'),
    paymentPanelUpi: document.getElementById('paymentPanelUpi'),
    paymentPanelCod: document.getElementById('paymentPanelCod'),
    checkoutSummaryItems: document.getElementById('checkoutSummaryItems'),
    coSubtotal: document.getElementById('coSubtotal'),
    coDiscountRow: document.getElementById('coDiscountRow'),
    coDiscount: document.getElementById('coDiscount'),
    coShipping: document.getElementById('coShipping'),
    coTotal: document.getElementById('coTotal'),
    checkoutSubmitTotal: document.getElementById('checkoutSubmitTotal'),
    cardNumber: document.getElementById('cardNumber'),
    cardExpiry: document.getElementById('cardExpiry'),
    receiptOrderId: document.getElementById('receiptOrderId'),
    receiptDate: document.getElementById('receiptDate'),
    receiptPayment: document.getElementById('receiptPayment'),
    receiptTotal: document.getElementById('receiptTotal'),
    receiptAddress: document.getElementById('receiptAddress'),
    receiptItems: document.getElementById('receiptItems'),
    continueShoppingBtn: document.getElementById('continueShoppingBtn'),
    toastContainer: document.getElementById('toastContainer'),
  };

  /* ------------------------------------------------------------------------
     Helpers
     ------------------------------------------------------------------------ */
  function loadStorage(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveStorage(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Ignore storage quota or private browsing errors
    }
  }

  function formatMoney(amount) {
    return `$${Number(amount).toFixed(2)}`;
  }

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function getProductById(id) {
    return PRODUCTS.find((p) => p.id === id) || null;
  }

  function showToast(message, type = 'info') {
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.setAttribute('role', 'status');
    toast.textContent = message;
    els.toastContainer.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(8px)';
      toast.style.transition = 'opacity 180ms ease, transform 180ms ease';
      setTimeout(() => toast.remove(), 200);
    }, 3000);
  }

  /* ------------------------------------------------------------------------
     Custom Inline SVG Product Illustrations
     ------------------------------------------------------------------------ */
  function renderProductSvg(product, accentOverride) {
    const accent = accentOverride || product.variants[0].color;
    const type = product.artType;

    switch (type) {
      case 'headphones':
        return `
          <svg viewBox="0 0 240 180" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <ellipse cx="120" cy="154" rx="64" ry="9" fill="#111827" fill-opacity="0.1"/>
            <path d="M58 96 C58 38, 182 38, 182 96" stroke="${accent}" stroke-width="11" stroke-linecap="round"/>
            <path d="M68 90 C68 48, 172 48, 172 90" stroke="#9CA3AF" stroke-width="3" stroke-linecap="round"/>
            <rect x="40" y="84" width="28" height="58" rx="13" fill="#111827"/>
            <rect x="60" y="89" width="12" height="48" rx="6" fill="#4B5563"/>
            <circle cx="52" cy="113" r="8" fill="${accent}"/>
            <rect x="172" y="84" width="28" height="58" rx="13" fill="#111827"/>
            <rect x="168" y="89" width="12" height="48" rx="6" fill="#4B5563"/>
            <circle cx="188" cy="113" r="8" fill="${accent}"/>
          </svg>`;

      case 'keyboard':
        return `
          <svg viewBox="0 0 240 180" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <ellipse cx="120" cy="150" rx="88" ry="10" fill="#111827" fill-opacity="0.1"/>
            <rect x="26" y="48" width="188" height="92" rx="12" fill="${accent}"/>
            <rect x="34" y="56" width="172" height="76" rx="7" fill="#111827"/>
            <rect x="42" y="64" width="16" height="12" rx="3" fill="#3B82F6"/>
            <rect x="62" y="64" width="14" height="12" rx="3" fill="#E5E7EB"/>
            <rect x="80" y="64" width="14" height="12" rx="3" fill="#E5E7EB"/>
            <rect x="98" y="64" width="14" height="12" rx="3" fill="#E5E7EB"/>
            <rect x="116" y="64" width="14" height="12" rx="3" fill="#E5E7EB"/>
            <rect x="134" y="64" width="14" height="12" rx="3" fill="#E5E7EB"/>
            <rect x="152" y="64" width="14" height="12" rx="3" fill="#E5E7EB"/>
            <circle cx="188" cy="70" r="8" fill="#D1D5DB" stroke="#6B7280" stroke-width="2"/>
            <rect x="42" y="82" width="22" height="12" rx="3" fill="#9CA3AF"/>
            <rect x="68" y="82" width="14" height="12" rx="3" fill="#F3F4F6"/>
            <rect x="86" y="82" width="14" height="12" rx="3" fill="#F3F4F6"/>
            <rect x="104" y="82" width="14" height="12" rx="3" fill="#F3F4F6"/>
            <rect x="122" y="82" width="14" height="12" rx="3" fill="#F3F4F6"/>
            <rect x="140" y="82" width="14" height="12" rx="3" fill="#F3F4F6"/>
            <rect x="158" y="82" width="38" height="12" rx="3" fill="#9CA3AF"/>
            <rect x="42" y="100" width="28" height="12" rx="3" fill="#9CA3AF"/>
            <rect x="74" y="100" width="72" height="12" rx="3" fill="#F3F4F6"/>
            <rect x="150" y="100" width="22" height="12" rx="3" fill="#3B82F6"/>
            <rect x="176" y="100" width="20" height="12" rx="3" fill="#9CA3AF"/>
          </svg>`;

      case 'watch':
        return `
          <svg viewBox="0 0 240 180" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <ellipse cx="120" cy="158" rx="46" ry="8" fill="#111827" fill-opacity="0.1"/>
            <rect x="96" y="18" width="48" height="36" rx="8" fill="${accent}"/>
            <rect x="96" y="126" width="48" height="36" rx="8" fill="${accent}"/>
            <rect x="76" y="42" width="88" height="96" rx="26" fill="#374151"/>
            <circle cx="120" cy="90" r="38" fill="#111827" stroke="#9CA3AF" stroke-width="3"/>
            <circle cx="120" cy="90" r="28" stroke="#3B82F6" stroke-width="4" stroke-dasharray="130 45" stroke-linecap="round"/>
            <path d="M120 90V72M120 90l12 8" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round"/>
            <rect x="164" y="76" width="7" height="16" rx="3" fill="#9CA3AF"/>
          </svg>`;

      case 'speaker':
        return `
          <svg viewBox="0 0 240 180" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <ellipse cx="120" cy="156" rx="60" ry="8" fill="#111827" fill-opacity="0.12"/>
            <rect x="74" y="24" width="92" height="128" rx="16" fill="${accent}"/>
            <rect x="82" y="32" width="76" height="112" rx="10" fill="#1F2937"/>
            <circle cx="120" cy="60" r="14" fill="#111827" stroke="#6B7280" stroke-width="2"/>
            <circle cx="120" cy="60" r="5" fill="#3B82F6"/>
            <circle cx="120" cy="110" r="28" fill="#111827" stroke="#4B5563" stroke-width="3"/>
            <circle cx="120" cy="110" r="14" fill="#374151"/>
            <circle cx="120" cy="110" r="5" fill="#9CA3AF"/>
          </svg>`;

      case 'lamp':
        return `
          <svg viewBox="0 0 240 180" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <path d="M56 64 L184 64 L212 152 L28 152 Z" fill="#FEF3C7" fill-opacity="0.7"/>
            <rect x="40" y="50" width="160" height="16" rx="8" fill="${accent}"/>
            <rect x="104" y="38" width="32" height="18" rx="5" fill="#111827"/>
            <rect x="52" y="63" width="136" height="4" rx="2" fill="#FDE68A"/>
            <circle cx="182" cy="134" r="16" fill="#1F2937" stroke="#9CA3AF" stroke-width="2"/>
            <circle cx="182" cy="134" r="7" fill="#3B82F6"/>
          </svg>`;

      case 'ssd':
        return `
          <svg viewBox="0 0 240 180" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <ellipse cx="120" cy="152" rx="64" ry="9" fill="#111827" fill-opacity="0.1"/>
            <rect x="64" y="36" width="112" height="106" rx="16" fill="#111827"/>
            <rect x="74" y="46" width="92" height="86" rx="10" fill="${accent}"/>
            <path d="M88 64h64M88 76h64M88 88h64" stroke="#FFFFFF" stroke-opacity="0.3" stroke-width="4" stroke-linecap="round"/>
            <rect x="88" y="106" width="38" height="10" rx="5" fill="#FFFFFF" fill-opacity="0.9"/>
            <circle cx="150" cy="111" r="4" fill="#10B981"/>
          </svg>`;

      case 'mouse':
        return `
          <svg viewBox="0 0 240 180" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <ellipse cx="120" cy="154" rx="50" ry="9" fill="#111827" fill-opacity="0.12"/>
            <rect x="80" y="30" width="80" height="118" rx="40" fill="${accent}"/>
            <path d="M82 76h76" stroke="#111827" stroke-opacity="0.25" stroke-width="2"/>
            <line x1="120" y1="30" x2="120" y2="76" stroke="#111827" stroke-opacity="0.25" stroke-width="2"/>
            <rect x="114" y="44" width="12" height="24" rx="6" fill="#111827"/>
            <circle cx="120" cy="56" r="2.5" fill="#3B82F6"/>
          </svg>`;

      case 'earbuds':
        return `
          <svg viewBox="0 0 240 180" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <ellipse cx="120" cy="152" rx="68" ry="9" fill="#111827" fill-opacity="0.1"/>
            <rect x="72" y="54" width="96" height="84" rx="28" fill="${accent}"/>
            <path d="M74 88h92" stroke="#111827" stroke-opacity="0.25" stroke-width="2.5"/>
            <rect x="108" y="84" width="24" height="8" rx="4" fill="#9CA3AF"/>
            <circle cx="120" cy="112" r="3.5" fill="#10B981"/>
            <circle cx="56" cy="116" r="14" fill="#111827"/>
            <rect x="52" y="122" width="8" height="22" rx="4" fill="#374151"/>
            <circle cx="184" cy="116" r="14" fill="#111827"/>
            <rect x="180" y="122" width="8" height="22" rx="4" fill="#374151"/>
          </svg>`;

      case 'charger':
        return `
          <svg viewBox="0 0 240 180" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <ellipse cx="120" cy="154" rx="66" ry="9" fill="#111827" fill-opacity="0.1"/>
            <rect x="66" y="132" width="108" height="16" rx="8" fill="${accent}"/>
            <path d="M120 132 L120 74" stroke="#6B7280" stroke-width="10" stroke-linecap="round"/>
            <rect x="86" y="34" width="68" height="68" rx="16" fill="#111827" stroke="#3B82F6" stroke-width="3"/>
            <circle cx="120" cy="68" r="18" stroke="#FFFFFF" stroke-opacity="0.85" stroke-width="3"/>
            <circle cx="164" cy="108" r="12" fill="#374151"/>
          </svg>`;

      case 'hub':
        return `
          <svg viewBox="0 0 240 180" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <ellipse cx="120" cy="148" rx="82" ry="8" fill="#111827" fill-opacity="0.1"/>
            <path d="M36 96 C20 96, 20 60, 44 60" stroke="#374151" stroke-width="6" stroke-linecap="round"/>
            <rect x="36" y="76" width="168" height="44" rx="10" fill="${accent}"/>
            <rect x="50" y="92" width="22" height="11" rx="2" fill="#111827"/>
            <rect x="80" y="92" width="22" height="11" rx="2" fill="#111827"/>
            <rect x="110" y="92" width="22" height="11" rx="2" fill="#111827"/>
            <rect x="142" y="93" width="16" height="9" rx="4" fill="#111827"/>
            <rect x="168" y="90" width="20" height="14" rx="2" fill="#111827"/>
            <circle cx="195" cy="86" r="3" fill="#3B82F6"/>
          </svg>`;

      case 'band':
        return `
          <svg viewBox="0 0 240 180" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <ellipse cx="120" cy="154" rx="48" ry="8" fill="#111827" fill-opacity="0.1"/>
            <rect x="78" y="34" width="84" height="112" rx="42" stroke="${accent}" stroke-width="18"/>
            <rect x="92" y="26" width="56" height="22" rx="6" fill="#111827"/>
            <rect x="104" y="34" width="32" height="6" rx="3" fill="#10B981"/>
          </svg>`;

      case 'sling':
      default:
        return `
          <svg viewBox="0 0 240 180" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <ellipse cx="120" cy="154" rx="74" ry="9" fill="#111827" fill-opacity="0.1"/>
            <path d="M52 72 C76 34, 164 34, 188 72" stroke="#374151" stroke-width="10" stroke-linecap="round"/>
            <rect x="44" y="64" width="152" height="76" rx="22" fill="${accent}"/>
            <path d="M56 94h128" stroke="#111827" stroke-opacity="0.4" stroke-width="4" stroke-linecap="round"/>
            <rect x="108" y="88" width="24" height="12" rx="4" fill="#3B82F6"/>
          </svg>`;
    }
  }

  /* ------------------------------------------------------------------------
     URL State Synchronization
     ------------------------------------------------------------------------ */
  function readFiltersFromUrl() {
    try {
      const params = new URLSearchParams(window.location.search);
      const cat = params.get('category');
      const maxPrice = Number(params.get('maxPrice'));
      const minRating = Number(params.get('minRating'));
      const q = params.get('q');
      const sort = params.get('sort');

      if (cat && ['all', 'Audio', 'Workspace', 'Wearables', 'Accessories'].includes(cat)) {
        state.filters.category = cat;
      }
      if (!Number.isNaN(maxPrice) && maxPrice >= 30 && maxPrice <= 400) {
        state.filters.maxPrice = maxPrice;
      }
      if (!Number.isNaN(minRating) && [0, 4.5, 4.8].includes(minRating)) {
        state.filters.minRating = minRating;
      }
      if (typeof q === 'string') {
        state.filters.search = q;
      }
      if (sort && ['featured', 'price-asc', 'price-desc', 'rating-desc'].includes(sort)) {
        state.filters.sort = sort;
      }
    } catch {
      // Fallback to default filters if URL parsing fails
    }
  }

  function syncFiltersToUrl() {
    try {
      const params = new URLSearchParams();
      if (state.filters.category !== 'all') params.set('category', state.filters.category);
      if (state.filters.maxPrice !== 400) params.set('maxPrice', String(state.filters.maxPrice));
      if (state.filters.minRating !== 0) params.set('minRating', String(state.filters.minRating));
      if (state.filters.search.trim()) params.set('q', state.filters.search.trim());
      if (state.filters.sort !== 'featured') params.set('sort', state.filters.sort);

      const query = params.toString();
      const targetUrl = query ? `?${query}` : window.location.pathname;
      window.history.replaceState(null, '', targetUrl);
    } catch {
      // Ignore history errors on restricted protocols
    }
  }

  /* ------------------------------------------------------------------------
     Catalog Filtering & Rendering
     ------------------------------------------------------------------------ */
  function getFilteredProducts() {
    const query = state.filters.search.trim().toLowerCase();

    const filtered = PRODUCTS.filter((product) => {
      if (state.filters.category !== 'all' && product.category !== state.filters.category) {
        return false;
      }
      if (product.price > state.filters.maxPrice) {
        return false;
      }
      if (product.rating < state.filters.minRating) {
        return false;
      }
      if (query) {
        const haystack = [
          product.name,
          product.category,
          product.shortDesc,
          product.description,
          ...product.specs,
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(query)) return false;
      }
      return true;
    });

    switch (state.filters.sort) {
      case 'price-asc':
        filtered.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        filtered.sort((a, b) => b.price - a.price);
        break;
      case 'rating-desc':
        filtered.sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount);
        break;
      case 'featured':
      default:
        break;
    }

    return filtered;
  }

  function syncFilterControlsUI() {
    els.searchInput.value = state.filters.search;
    els.clearSearchBtn.hidden = state.filters.search.length === 0;
    els.priceRange.value = String(state.filters.maxPrice);
    els.priceValueLabel.textContent = `$${state.filters.maxPrice}`;
    els.sortSelect.value = state.filters.sort;

    els.categoryPills.forEach((pill) => {
      pill.classList.toggle('active', pill.dataset.category === state.filters.category);
    });

    els.navLinks.forEach((link) => {
      if (link.classList.contains('nav-link')) {
        link.classList.toggle('active', link.dataset.navCategory === state.filters.category);
      }
    });

    els.ratingRadios.forEach((radio) => {
      radio.checked = Number(radio.value) === state.filters.minRating;
    });
  }

  function renderActiveFilterChips() {
    const chips = [];
    if (state.filters.category !== 'all') {
      chips.push({ key: 'category', label: `Category: ${state.filters.category}` });
    }
    if (state.filters.maxPrice < 400) {
      chips.push({ key: 'maxPrice', label: `Under $${state.filters.maxPrice}` });
    }
    if (state.filters.minRating > 0) {
      chips.push({ key: 'minRating', label: `${state.filters.minRating}★ & up` });
    }
    if (state.filters.search.trim()) {
      chips.push({ key: 'search', label: `Search: "${state.filters.search.trim()}"` });
    }

    if (chips.length === 0) {
      els.activeFilterChips.hidden = true;
      els.activeFilterChips.innerHTML = '';
      return;
    }

    els.activeFilterChips.hidden = false;
    els.activeFilterChips.innerHTML = chips
      .map(
        (chip) => `
          <span class="active-chip">
            ${escapeHtml(chip.label)}
            <button type="button" data-clear-chip="${chip.key}" aria-label="Remove ${escapeHtml(chip.label)} filter">&times;</button>
          </span>
        `
      )
      .join('');
  }

  function renderCatalog() {
    syncFilterControlsUI();
    renderActiveFilterChips();

    const items = getFilteredProducts();
    els.resultsCount.textContent = `Showing ${items.length} of ${PRODUCTS.length} products`;

    if (items.length === 0) {
      els.productGrid.innerHTML = '';
      els.emptyState.hidden = false;
      return;
    }

    els.emptyState.hidden = true;
    els.productGrid.innerHTML = items
      .map((product) => {
        const isWishlisted = state.wishlist.includes(product.id);
        const badgeClass =
          product.badgeType === 'sale'
            ? 'badge-sale'
            : product.badgeType === 'new'
            ? 'badge-new'
            : '';
        const swatchesHtml = product.variants
          .map(
            (v) =>
              `<span class="swatch-dot" style="background:${v.color}" title="${escapeHtml(v.name)}"></span>`
          )
          .join('');

        return `
          <article class="product-card" data-product-id="${product.id}">
            <div class="product-thumb" data-quick-view="${product.id}" role="button" tabindex="0" aria-label="Quick view ${escapeHtml(product.name)}">
              ${
                product.badge
                  ? `<span class="product-badge ${badgeClass}">${escapeHtml(product.badge)}</span>`
                  : ''
              }
              <button
                type="button"
                class="card-wishlist-btn ${isWishlisted ? 'is-wishlisted' : ''}"
                data-toggle-wishlist="${product.id}"
                aria-label="${isWishlisted ? 'Remove from saved items' : 'Save item'}"
                aria-pressed="${isWishlisted}"
              >
                ${isWishlisted ? '&#9829;' : '&#9825;'}
              </button>
              ${renderProductSvg(product)}
            </div>

            <div class="product-body">
              <div class="product-meta">
                <span>${escapeHtml(product.category)}</span>
                <span class="product-rating">
                  <span class="star-icon" aria-hidden="true">&#9733;</span>
                  ${product.rating.toFixed(1)} (${product.reviewCount})
                </span>
              </div>
              <h3 class="product-title" data-quick-view="${product.id}">${escapeHtml(product.name)}</h3>
              <p class="product-desc">${escapeHtml(product.shortDesc)}</p>
              <div class="product-swatches" aria-label="Available finishes">${swatchesHtml}</div>
              <div class="product-footer">
                <div class="price-block">
                  <span class="price-current">${formatMoney(product.price)}</span>
                  ${
                    product.originalPrice
                      ? `<span class="price-original">${formatMoney(product.originalPrice)}</span>`
                      : ''
                  }
                </div>
                <div class="card-actions">
                  <button type="button" class="btn-card-qv" data-quick-view="${product.id}">Quick View</button>
                  <button type="button" class="btn-card-add" data-add-default="${product.id}">Add</button>
                </div>
              </div>
            </div>
          </article>
        `;
      })
      .join('');
  }

  function resetAllFilters() {
    state.filters = {
      category: 'all',
      maxPrice: 400,
      minRating: 0,
      search: '',
      sort: 'featured',
    };
    syncFiltersToUrl();
    renderCatalog();
  }

  /* ------------------------------------------------------------------------
     Cart & Totals Logic
     ------------------------------------------------------------------------ */
  function calculateTotals() {
    const subtotal = state.cart.reduce((sum, item) => {
      const product = getProductById(item.productId);
      return product ? sum + product.price * item.qty : sum;
    }, 0);

    const promo = PROMO_CODES[state.promoCode] || null;
    const discount = promo ? Number((subtotal * promo.rate).toFixed(2)) : 0;
    const shipping =
      state.cart.length === 0 ? 0 : subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : FLAT_SHIPPING_FEE;
    const total = Math.max(0, subtotal - discount + shipping);

    return { subtotal, discount, shipping, total, promo };
  }

  function addToCart(productId, variantIndex = 0) {
    const product = getProductById(productId);
    if (!product) return;

    const variant = product.variants[variantIndex] || product.variants[0];
    const existing = state.cart.find(
      (item) => item.productId === productId && item.variantName === variant.name
    );

    if (existing) {
      existing.qty += 1;
    } else {
      state.cart.push({
        productId,
        variantName: variant.name,
        variantColor: variant.color,
        qty: 1,
      });
    }

    saveStorage(STORAGE_KEYS.cart, state.cart);
    renderCart();
    showToast(`Added ${product.name} (${variant.name}) to cart`, 'success');
  }

  function updateCartQty(index, delta) {
    const item = state.cart[index];
    if (!item) return;

    item.qty += delta;
    if (item.qty <= 0) {
      state.cart.splice(index, 1);
    }

    saveStorage(STORAGE_KEYS.cart, state.cart);
    renderCart();
  }

  function removeCartItem(index) {
    const removed = state.cart.splice(index, 1)[0];
    saveStorage(STORAGE_KEYS.cart, state.cart);
    renderCart();
    if (removed) {
      const product = getProductById(removed.productId);
      if (product) showToast(`Removed ${product.name} from cart`, 'info');
    }
  }

  function renderCart() {
    const totalItems = state.cart.reduce((sum, item) => sum + item.qty, 0);
    els.cartBadge.textContent = String(totalItems);
    els.cartDrawerCount.textContent = String(totalItems);

    if (state.cart.length === 0) {
      els.cartItemsContainer.innerHTML = `
        <div class="drawer-empty">
          <h3>Your cart is empty</h3>
          <p>Explore the catalog and add tech essentials to get started.</p>
        </div>
      `;
      els.cartFooter.hidden = true;
      return;
    }

    els.cartFooter.hidden = false;
    els.cartItemsContainer.innerHTML = state.cart
      .map((item, idx) => {
        const product = getProductById(item.productId);
        if (!product) return '';
        return `
          <div class="cart-item">
            <div class="cart-item-thumb">${renderProductSvg(product, item.variantColor)}</div>
            <div class="cart-item-info">
              <div class="cart-item-top">
                <div>
                  <p class="cart-item-title">${escapeHtml(product.name)}</p>
                  <span class="cart-item-variant">${escapeHtml(item.variantName)}</span>
                </div>
                <button type="button" class="cart-item-remove" data-remove-cart="${idx}">Remove</button>
              </div>
              <div class="cart-item-bottom">
                <div class="qty-stepper" role="group" aria-label="Quantity for ${escapeHtml(product.name)}">
                  <button type="button" data-qty-delta="-1" data-cart-idx="${idx}" aria-label="Decrease quantity">&minus;</button>
                  <span>${item.qty}</span>
                  <button type="button" data-qty-delta="1" data-cart-idx="${idx}" aria-label="Increase quantity">+</button>
                </div>
                <span class="cart-item-price">${formatMoney(product.price * item.qty)}</span>
              </div>
            </div>
          </div>
        `;
      })
      .join('');

    const { subtotal, discount, shipping, total, promo } = calculateTotals();
    els.cartSubtotal.textContent = formatMoney(subtotal);
    els.cartDiscountRow.hidden = discount <= 0;
    els.cartDiscount.textContent = `-${formatMoney(discount)}`;
    els.cartShipping.textContent = shipping === 0 ? 'Free' : formatMoney(shipping);
    els.cartTotal.textContent = formatMoney(total);

    if (promo) {
      els.promoAppliedRow.hidden = false;
      els.promoAppliedCode.textContent = state.promoCode;
      els.promoDiscountPct.textContent = promo.label;
    } else {
      els.promoAppliedRow.hidden = true;
    }
  }

  /* ------------------------------------------------------------------------
     Wishlist Logic
     ------------------------------------------------------------------------ */
  function toggleWishlist(productId) {
    const product = getProductById(productId);
    if (!product) return;

    const index = state.wishlist.indexOf(productId);
    if (index >= 0) {
      state.wishlist.splice(index, 1);
      showToast(`Removed ${product.name} from saved items`, 'info');
    } else {
      state.wishlist.push(productId);
      showToast(`Saved ${product.name} to wishlist`, 'success');
    }

    saveStorage(STORAGE_KEYS.wishlist, state.wishlist);
    renderWishlist();
    renderCatalog();
    if (state.quickView.productId === productId) {
      syncQuickViewWishlistBtn();
    }
  }

  function renderWishlist() {
    els.wishlistBadge.textContent = String(state.wishlist.length);
    els.wishlistDrawerCount.textContent = String(state.wishlist.length);

    if (state.wishlist.length === 0) {
      els.wishlistItemsContainer.innerHTML = `
        <div class="drawer-empty">
          <h3>No saved items yet</h3>
          <p>Tap the heart icon on any product to save it for later.</p>
        </div>
      `;
      return;
    }

    els.wishlistItemsContainer.innerHTML = state.wishlist
      .map((id) => {
        const product = getProductById(id);
        if (!product) return '';
        return `
          <div class="cart-item">
            <div class="cart-item-thumb">${renderProductSvg(product)}</div>
            <div class="cart-item-info">
              <div class="cart-item-top">
                <div>
                  <p class="cart-item-title">${escapeHtml(product.name)}</p>
                  <span class="cart-item-variant">${escapeHtml(product.category)} &middot; ${formatMoney(product.price)}</span>
                </div>
                <button type="button" class="cart-item-remove" data-toggle-wishlist="${product.id}">Remove</button>
              </div>
              <div class="cart-item-bottom">
                <button type="button" class="btn btn-secondary btn-sm" data-qv-from-wishlist="${product.id}">Quick View</button>
                <button type="button" class="btn btn-primary btn-sm" data-move-to-cart="${product.id}">Add to Cart</button>
              </div>
            </div>
          </div>
        `;
      })
      .join('');
  }

  /* ------------------------------------------------------------------------
     Overlays, Drawers & Quick View Modal
     ------------------------------------------------------------------------ */
  function closeAllOverlays() {
    els.quickViewModal.hidden = true;
    els.checkoutModal.hidden = true;
    els.cartDrawer.hidden = true;
    els.wishlistDrawer.hidden = true;
    els.overlayBackdrop.hidden = true;
    document.body.style.overflow = '';

    if (state.lastFocusedElement && typeof state.lastFocusedElement.focus === 'function') {
      state.lastFocusedElement.focus();
      state.lastFocusedElement = null;
    }
  }

  function openOverlay(element) {
    state.lastFocusedElement = document.activeElement;
    els.quickViewModal.hidden = true;
    els.checkoutModal.hidden = true;
    els.cartDrawer.hidden = true;
    els.wishlistDrawer.hidden = true;

    els.overlayBackdrop.hidden = false;
    element.hidden = false;
    document.body.style.overflow = 'hidden';

    const closeBtn = element.querySelector('.modal-close');
    if (closeBtn) closeBtn.focus();
  }

  function openQuickView(productId) {
    const product = getProductById(productId);
    if (!product) return;

    state.quickView = { productId, variantIndex: 0 };
    renderQuickViewContent();
    openOverlay(els.quickViewModal);
  }

  function renderQuickViewContent() {
    const product = getProductById(state.quickView.productId);
    if (!product) return;

    const variant = product.variants[state.quickView.variantIndex] || product.variants[0];
    els.qvMedia.innerHTML = renderProductSvg(product, variant.color);
    els.qvCategory.textContent = product.category;
    if (product.badge) {
      els.qvBadge.hidden = false;
      els.qvBadge.textContent = product.badge;
    } else {
      els.qvBadge.hidden = true;
    }

    els.qvTitle.textContent = product.name;
    els.qvRating.innerHTML = `<span class="star-icon" aria-hidden="true">&#9733;</span> <strong>${product.rating.toFixed(1)}</strong> (${product.reviewCount} verified reviews)`;
    els.qvPrice.textContent = formatMoney(product.price);

    if (product.originalPrice) {
      els.qvOriginalPrice.hidden = false;
      els.qvOriginalPrice.textContent = formatMoney(product.originalPrice);
    } else {
      els.qvOriginalPrice.hidden = true;
    }

    els.qvDescription.textContent = product.description;
    els.qvSelectedVariantName.textContent = variant.name;

    els.qvSwatches.innerHTML = product.variants
      .map(
        (v, idx) => `
          <button
            type="button"
            class="swatch-btn ${idx === state.quickView.variantIndex ? 'active' : ''}"
            data-qv-variant="${idx}"
            aria-label="Select finish ${escapeHtml(v.name)}"
            title="${escapeHtml(v.name)}"
          >
            <span style="background:${v.color}"></span>
          </button>
        `
      )
      .join('');

    els.qvSpecsList.innerHTML = product.specs
      .map((spec) => `<li>${escapeHtml(spec)}</li>`)
      .join('');

    syncQuickViewWishlistBtn();
  }

  function syncQuickViewWishlistBtn() {
    const isSaved = state.wishlist.includes(state.quickView.productId);
    els.qvWishlistIcon.innerHTML = isSaved ? '&#9829;' : '&#9825;';
    els.qvWishlistText.textContent = isSaved ? 'Saved' : 'Save';
    els.qvWishlistBtn.setAttribute('aria-pressed', String(isSaved));
  }

  /* ------------------------------------------------------------------------
     Checkout & Validation
     ------------------------------------------------------------------------ */
  function openCheckout() {
    if (state.cart.length === 0) {
      showToast('Add at least one item before checking out', 'error');
      return;
    }

    els.checkoutFormView.hidden = false;
    els.checkoutReceiptView.hidden = true;
    clearCheckoutErrors();
    renderCheckoutSummary();
    openOverlay(els.checkoutModal);
  }

  function renderCheckoutSummary() {
    els.checkoutSummaryItems.innerHTML = state.cart
      .map((item) => {
        const product = getProductById(item.productId);
        if (!product) return '';
        return `
          <div class="summary-item">
            <div>
              <strong>${escapeHtml(product.name)}</strong> &times; ${item.qty}
              <span class="summary-item-sub">${escapeHtml(item.variantName)}</span>
            </div>
            <span>${formatMoney(product.price * item.qty)}</span>
          </div>
        `;
      })
      .join('');

    const { subtotal, discount, shipping, total } = calculateTotals();
    els.coSubtotal.textContent = formatMoney(subtotal);
    els.coDiscountRow.hidden = discount <= 0;
    els.coDiscount.textContent = `-${formatMoney(discount)}`;
    els.coShipping.textContent = shipping === 0 ? 'Free' : formatMoney(shipping);
    els.coTotal.textContent = formatMoney(total);
    els.checkoutSubmitTotal.textContent = formatMoney(total);
  }

  function switchPaymentTab(tabName) {
    state.paymentMethod = tabName;
    els.paymentTabs.forEach((tab) => {
      const isSelected = tab.dataset.paymentTab === tabName;
      tab.classList.toggle('active', isSelected);
      tab.setAttribute('aria-selected', String(isSelected));
    });

    els.paymentPanelCard.hidden = tabName !== 'card';
    els.paymentPanelUpi.hidden = tabName !== 'upi';
    els.paymentPanelCod.hidden = tabName !== 'cod';
    clearCheckoutErrors();
  }

  function setFieldError(fieldName, message) {
    const input = els.checkoutForm.elements[fieldName];
    const errorEl = els.checkoutForm.querySelector(`[data-error-for="${fieldName}"]`);
    if (input) input.classList.toggle('is-invalid', Boolean(message));
    if (errorEl) errorEl.textContent = message || '';
  }

  function clearCheckoutErrors() {
    els.checkoutForm.querySelectorAll('.field-error').forEach((el) => {
      el.textContent = '';
    });
    els.checkoutForm.querySelectorAll('.is-invalid').forEach((el) => {
      el.classList.remove('is-invalid');
    });
  }

  function validateCheckoutForm() {
    clearCheckoutErrors();
    let valid = true;

    const data = new FormData(els.checkoutForm);
    const name = String(data.get('shipName') || '').trim();
    const email = String(data.get('shipEmail') || '').trim();
    const address = String(data.get('shipAddress') || '').trim();
    const city = String(data.get('shipCity') || '').trim();
    const zip = String(data.get('shipZip') || '').trim();

    if (name.length < 2) {
      setFieldError('shipName', 'Enter your full name');
      valid = false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setFieldError('shipEmail', 'Enter a valid email address');
      valid = false;
    }
    if (address.length < 5) {
      setFieldError('shipAddress', 'Enter a complete street address');
      valid = false;
    }
    if (city.length < 2) {
      setFieldError('shipCity', 'Enter a valid city');
      valid = false;
    }
    if (!/^[A-Za-z0-9\s-]{3,10}$/.test(zip)) {
      setFieldError('shipZip', 'Enter a valid postal code');
      valid = false;
    }

    if (state.paymentMethod === 'card') {
      const rawCard = String(data.get('cardNumber') || '').replace(/\s+/g, '');
      const expiry = String(data.get('cardExpiry') || '').trim();
      const cvv = String(data.get('cardCvv') || '').trim();

      if (!/^\d{16}$/.test(rawCard)) {
        setFieldError('cardNumber', 'Enter a 16-digit card number');
        valid = false;
      }
      if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(expiry)) {
        setFieldError('cardExpiry', 'Use MM/YY format');
        valid = false;
      }
      if (!/^\d{3,4}$/.test(cvv)) {
        setFieldError('cardCvv', 'Enter a 3 or 4-digit CVV');
        valid = false;
      }
    } else if (state.paymentMethod === 'upi') {
      const upiId = String(data.get('upiId') || '').trim();
      if (!/^[a-zA-Z0-9._-]{2,}@[a-zA-Z0-9]{2,}$/.test(upiId)) {
        setFieldError('upiId', 'Enter a valid UPI ID (e.g. alex@okaxis)');
        valid = false;
      }
    }

    return { valid, shipping: { name, email, address, city, zip } };
  }

  function completeSimulatedOrder(shippingInfo) {
    const { total } = calculateTotals();
    const orderId = `KOVA-${Math.floor(100000 + Math.random() * 900000)}`;
    const now = new Date();
    const dateLabel = now.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });

    let paymentLabel = 'Cash on Delivery';
    if (state.paymentMethod === 'card') {
      const digits = String(els.cardNumber.value || '').replace(/\D/g, '');
      paymentLabel = `Card •••• ${digits.slice(-4) || '0000'}`;
    } else if (state.paymentMethod === 'upi') {
      paymentLabel = `UPI (${els.checkoutForm.elements.upiId.value.trim()})`;
    }

    els.receiptOrderId.textContent = orderId;
    els.receiptDate.textContent = dateLabel;
    els.receiptPayment.textContent = paymentLabel;
    els.receiptTotal.textContent = formatMoney(total);
    els.receiptAddress.textContent = `${shippingInfo.name}, ${shippingInfo.address}, ${shippingInfo.city} ${shippingInfo.zip} (${shippingInfo.email})`;

    els.receiptItems.innerHTML = state.cart
      .map((item) => {
        const product = getProductById(item.productId);
        if (!product) return '';
        return `
          <div class="receipt-item-row">
            <span>${escapeHtml(product.name)} (${escapeHtml(item.variantName)}) &times; ${item.qty}</span>
            <strong>${formatMoney(product.price * item.qty)}</strong>
          </div>
        `;
      })
      .join('');

    // Clear cart & promo after order placement
    state.cart = [];
    state.promoCode = '';
    saveStorage(STORAGE_KEYS.cart, state.cart);
    saveStorage(STORAGE_KEYS.promo, state.promoCode);
    els.promoInput.value = '';
    els.promoFeedback.textContent = '';
    renderCart();

    els.checkoutFormView.hidden = true;
    els.checkoutReceiptView.hidden = false;
    showToast(`Order ${orderId} confirmed!`, 'success');
  }

  /* ------------------------------------------------------------------------
     Event Bindings
     ------------------------------------------------------------------------ */
  function bindEvents() {
    // Search
    els.searchInput.addEventListener('input', (e) => {
      state.filters.search = e.target.value;
      syncFiltersToUrl();
      renderCatalog();
    });

    els.clearSearchBtn.addEventListener('click', () => {
      state.filters.search = '';
      syncFiltersToUrl();
      renderCatalog();
      els.searchInput.focus();
    });

    // Category quick-links & sidebar pills
    document.addEventListener('click', (e) => {
      const navBtn = e.target.closest('[data-nav-category]');
      if (navBtn) {
        state.filters.category = navBtn.dataset.navCategory;
        syncFiltersToUrl();
        renderCatalog();
        document.getElementById('catalog').scrollIntoView({ behavior: 'smooth' });
        return;
      }

      const pill = e.target.closest('#categoryFilterGroup .filter-pill');
      if (pill) {
        state.filters.category = pill.dataset.category;
        syncFiltersToUrl();
        renderCatalog();
        return;
      }

      const clearChip = e.target.closest('[data-clear-chip]');
      if (clearChip) {
        const key = clearChip.dataset.clearChip;
        if (key === 'category') state.filters.category = 'all';
        if (key === 'maxPrice') state.filters.maxPrice = 400;
        if (key === 'minRating') state.filters.minRating = 0;
        if (key === 'search') state.filters.search = '';
        syncFiltersToUrl();
        renderCatalog();
        return;
      }

      const promoPill = e.target.closest('[data-promo]');
      if (promoPill) {
        const code = promoPill.dataset.promo;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(code).catch(() => {});
        }
        els.promoInput.value = code;
        showToast(`Promo code ${code} copied & ready for your cart`, 'info');
        return;
      }

      const wishlistToggle = e.target.closest('[data-toggle-wishlist]');
      if (wishlistToggle) {
        e.stopPropagation();
        toggleWishlist(wishlistToggle.dataset.toggleWishlist);
        return;
      }

      const addDefault = e.target.closest('[data-add-default]');
      if (addDefault) {
        e.stopPropagation();
        addToCart(addDefault.dataset.addDefault, 0);
        return;
      }

      const quickViewTrigger = e.target.closest('[data-quick-view]');
      if (quickViewTrigger) {
        openQuickView(quickViewTrigger.dataset.quickView);
        return;
      }

      const qvVariantBtn = e.target.closest('[data-qv-variant]');
      if (qvVariantBtn) {
        state.quickView.variantIndex = Number(qvVariantBtn.dataset.qvVariant);
        renderQuickViewContent();
        return;
      }

      const qtyBtn = e.target.closest('[data-qty-delta]');
      if (qtyBtn) {
        updateCartQty(Number(qtyBtn.dataset.cartIdx), Number(qtyBtn.dataset.qtyDelta));
        return;
      }

      const removeCartBtn = e.target.closest('[data-remove-cart]');
      if (removeCartBtn) {
        removeCartItem(Number(removeCartBtn.dataset.removeCart));
        return;
      }

      const moveCartBtn = e.target.closest('[data-move-to-cart]');
      if (moveCartBtn) {
        addToCart(moveCartBtn.dataset.moveToCart, 0);
        return;
      }

      const qvFromWishlistBtn = e.target.closest('[data-qv-from-wishlist]');
      if (qvFromWishlistBtn) {
        openQuickView(qvFromWishlistBtn.dataset.qvFromWishlist);
        return;
      }

      const closeModalBtn = e.target.closest('[data-close-modal], [data-close-drawer]');
      if (closeModalBtn) {
        closeAllOverlays();
      }
    });

    // Keyboard open for product thumbnail
    els.productGrid.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        const trigger = e.target.closest('.product-thumb[data-quick-view]');
        if (trigger) {
          e.preventDefault();
          openQuickView(trigger.dataset.quickView);
        }
      }
    });

    // Price slider
    els.priceRange.addEventListener('input', (e) => {
      state.filters.maxPrice = Number(e.target.value);
      syncFiltersToUrl();
      renderCatalog();
    });

    // Minimum rating radios
    els.ratingRadios.forEach((radio) => {
      radio.addEventListener('change', (e) => {
        state.filters.minRating = Number(e.target.value);
        syncFiltersToUrl();
        renderCatalog();
      });
    });

    // Sort select
    els.sortSelect.addEventListener('change', (e) => {
      state.filters.sort = e.target.value;
      syncFiltersToUrl();
      renderCatalog();
    });

    // Reset filters
    els.resetFiltersBtn.addEventListener('click', resetAllFilters);
    els.emptyResetBtn.addEventListener('click', resetAllFilters);

    // Hero Explore Audio CTA
    els.heroAudioBtn.addEventListener('click', () => {
      state.filters.category = 'Audio';
      syncFiltersToUrl();
      renderCatalog();
      document.getElementById('catalog').scrollIntoView({ behavior: 'smooth' });
    });

    // Mobile filters toggle
    els.mobileFilterToggle.addEventListener('click', () => {
      const open = els.filtersSidebar.classList.toggle('is-open');
      els.mobileFilterToggle.setAttribute('aria-expanded', String(open));
    });

    // Header drawers
    els.cartBtn.addEventListener('click', () => openOverlay(els.cartDrawer));
    els.wishlistBtn.addEventListener('click', () => openOverlay(els.wishlistDrawer));
    els.overlayBackdrop.addEventListener('click', closeAllOverlays);

    // Quick View buttons
    els.qvAddToCartBtn.addEventListener('click', () => {
      if (!state.quickView.productId) return;
      addToCart(state.quickView.productId, state.quickView.variantIndex);
      closeAllOverlays();
      openOverlay(els.cartDrawer);
    });

    els.qvWishlistBtn.addEventListener('click', () => {
      if (state.quickView.productId) {
        toggleWishlist(state.quickView.productId);
      }
    });

    // Promo code form
    els.promoForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const code = els.promoInput.value.trim().toUpperCase();
      if (!code) {
        els.promoFeedback.textContent = 'Enter SAVE10 or WELCOME15.';
        els.promoFeedback.className = 'promo-feedback is-error';
        return;
      }

      if (!PROMO_CODES[code]) {
        els.promoFeedback.textContent = `Code "${code}" is not valid. Try SAVE10 or WELCOME15.`;
        els.promoFeedback.className = 'promo-feedback is-error';
        return;
      }

      state.promoCode = code;
      saveStorage(STORAGE_KEYS.promo, code);
      els.promoInput.value = '';
      els.promoFeedback.textContent = `${code} applied (${PROMO_CODES[code].label}% off)!`;
      els.promoFeedback.className = 'promo-feedback is-success';
      renderCart();
      showToast(`Promo code ${code} applied`, 'success');
    });

    els.removePromoBtn.addEventListener('click', () => {
      state.promoCode = '';
      saveStorage(STORAGE_KEYS.promo, '');
      els.promoFeedback.textContent = '';
      els.promoFeedback.className = 'promo-feedback';
      renderCart();
      showToast('Promo code removed', 'info');
    });

    // Checkout triggers
    els.checkoutOpenBtn.addEventListener('click', openCheckout);

    els.paymentTabs.forEach((tab) => {
      tab.addEventListener('click', () => switchPaymentTab(tab.dataset.paymentTab));
    });

    // Card input formatting
    els.cardNumber.addEventListener('input', (e) => {
      const digits = e.target.value.replace(/\D/g, '').slice(0, 16);
      e.target.value = digits.replace(/(.{4})/g, '$1 ').trim();
    });

    els.cardExpiry.addEventListener('input', (e) => {
      const digits = e.target.value.replace(/\D/g, '').slice(0, 4);
      e.target.value = digits.length >= 3 ? `${digits.slice(0, 2)}/${digits.slice(2)}` : digits;
    });

    els.checkoutForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const result = validateCheckoutForm();
      if (!result.valid) {
        showToast('Please fix the highlighted fields', 'error');
        return;
      }
      completeSimulatedOrder(result.shipping);
    });

    els.continueShoppingBtn.addEventListener('click', () => {
      els.checkoutForm.reset();
      switchPaymentTab('card');
      closeAllOverlays();
    });

    // Escape closes active overlay
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !els.overlayBackdrop.hidden) {
        closeAllOverlays();
      }
    });
  }

  /* ------------------------------------------------------------------------
     Init
     ------------------------------------------------------------------------ */
  function init() {
    readFiltersFromUrl();
    bindEvents();
    renderCatalog();
    renderCart();
    renderWishlist();
  }

  init();
})();
