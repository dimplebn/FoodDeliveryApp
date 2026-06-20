/* ============================================
   EMBER EATS — JavaScript
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
  // --- DOM Elements ---
  const navbar = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const mobileOverlay = document.getElementById('mobile-overlay');
  const mobileLinks = mobileDrawer.querySelectorAll('a');
  const carouselTrack = document.getElementById('testimonials-track');
  const carouselDots = document.querySelectorAll('.carousel-dot');
  const revealElements = document.querySelectorAll('.reveal');

  // --- Navbar scroll behavior ---
  let lastScroll = 0;

  function handleNavbarScroll() {
    const scrollY = window.scrollY;

    if (scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    lastScroll = scrollY;
  }

  window.addEventListener('scroll', handleNavbarScroll, { passive: true });

  // --- Mobile menu toggle ---
  function openMobileMenu() {
    hamburger.classList.add('active');
    mobileDrawer.classList.add('open');
    mobileOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeMobileMenu() {
    hamburger.classList.remove('active');
    mobileDrawer.classList.remove('open');
    mobileOverlay.classList.remove('active');
    document.body.style.overflow = '';
  }

  hamburger.addEventListener('click', () => {
    if (mobileDrawer.classList.contains('open')) {
      closeMobileMenu();
    } else {
      openMobileMenu();
    }
  });

  mobileOverlay.addEventListener('click', closeMobileMenu);

  mobileLinks.forEach(link => {
    link.addEventListener('click', closeMobileMenu);
  });

  // --- Smooth scroll for anchor links ---
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (targetId === '#') return;

      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        e.preventDefault();
        const offsetTop = targetEl.getBoundingClientRect().top + window.scrollY - 80;
        window.scrollTo({ top: offsetTop, behavior: 'smooth' });
      }
    });
  });

  // --- Scroll-reveal (Intersection Observer) ---
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.15,
      rootMargin: '0px 0px -40px 0px',
    }
  );

  revealElements.forEach(el => revealObserver.observe(el));

  // --- Testimonials Carousel ---
  let currentSlide = 0;
  const totalSlides = document.querySelectorAll('.testimonial-slide').length;
  let carouselInterval;

  function goToSlide(index) {
    if (index < 0) index = totalSlides - 1;
    if (index >= totalSlides) index = 0;

    currentSlide = index;
    carouselTrack.style.transform = `translateX(-${currentSlide * 100}%)`;

    // Update dots
    carouselDots.forEach((dot, i) => {
      dot.classList.toggle('active', i === currentSlide);
    });
  }

  function nextSlide() {
    goToSlide(currentSlide + 1);
  }

  function startCarousel() {
    carouselInterval = setInterval(nextSlide, 5000);
  }

  function stopCarousel() {
    clearInterval(carouselInterval);
  }

  // Dot click handlers
  carouselDots.forEach((dot, i) => {
    dot.addEventListener('click', () => {
      goToSlide(i);
      stopCarousel();
      startCarousel();
    });
  });

  // Pause on hover
  const carouselContainer = document.querySelector('.testimonials-carousel');
  if (carouselContainer) {
    carouselContainer.addEventListener('mouseenter', stopCarousel);
    carouselContainer.addEventListener('mouseleave', startCarousel);
  }

  // Initialize carousel
  goToSlide(0);
  startCarousel();

  // --- Video + Canvas fallback ---
  const heroVideo = document.getElementById('hero-video');
  const heroCanvas = document.getElementById('hero-canvas');

  function startEmberAnimation() {
    if (!heroCanvas) return;
    heroCanvas.style.display = 'block';
    const ctx = heroCanvas.getContext('2d');
    let animId;

    function resize() {
      heroCanvas.width = heroCanvas.offsetWidth;
      heroCanvas.height = heroCanvas.offsetHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    // Ember particles
    const embers = [];
    const EMBER_COUNT = 60;
    const colors = ['#D17A2C', '#A89574', '#F0E6D1', '#e08830', '#c4622a'];

    for (let i = 0; i < EMBER_COUNT; i++) {
      embers.push({
        x: Math.random() * heroCanvas.width,
        y: Math.random() * heroCanvas.height,
        r: Math.random() * 3 + 1,
        dx: (Math.random() - 0.5) * 0.4,
        dy: -(Math.random() * 0.6 + 0.2),
        opacity: Math.random() * 0.6 + 0.2,
        color: colors[Math.floor(Math.random() * colors.length)],
        pulse: Math.random() * Math.PI * 2,
        pulseSpeed: Math.random() * 0.02 + 0.01,
      });
    }

    function draw() {
      ctx.clearRect(0, 0, heroCanvas.width, heroCanvas.height);
      ctx.fillStyle = '#0F0B08';
      ctx.fillRect(0, 0, heroCanvas.width, heroCanvas.height);

      // Warm ambient glow at bottom center
      const glow = ctx.createRadialGradient(
        heroCanvas.width / 2, heroCanvas.height * 0.85, 0,
        heroCanvas.width / 2, heroCanvas.height * 0.85, heroCanvas.width * 0.6
      );
      glow.addColorStop(0, 'rgba(209, 122, 44, 0.08)');
      glow.addColorStop(0.5, 'rgba(209, 122, 44, 0.03)');
      glow.addColorStop(1, 'rgba(209, 122, 44, 0)');
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, heroCanvas.width, heroCanvas.height);

      // Draw embers
      embers.forEach(e => {
        e.x += e.dx;
        e.y += e.dy;
        e.pulse += e.pulseSpeed;

        const currentOpacity = e.opacity * (0.5 + 0.5 * Math.sin(e.pulse));

        // Wrap around
        if (e.y < -10) {
          e.y = heroCanvas.height + 10;
          e.x = Math.random() * heroCanvas.width;
        }
        if (e.x < -10) e.x = heroCanvas.width + 10;
        if (e.x > heroCanvas.width + 10) e.x = -10;

        ctx.beginPath();
        ctx.arc(e.x, e.y, e.r, 0, Math.PI * 2);
        ctx.fillStyle = e.color;
        ctx.globalAlpha = currentOpacity;
        ctx.fill();
        ctx.globalAlpha = 1;
      });

      animId = requestAnimationFrame(draw);
    }

    draw();
  }

  if (heroVideo) {
    let videoLoaded = false;

    heroVideo.addEventListener('canplaythrough', () => {
      videoLoaded = true;
    });

    // Listen for errors on each source
    const sources = heroVideo.querySelectorAll('source');
    let failedSources = 0;

    sources.forEach(source => {
      source.addEventListener('error', () => {
        failedSources++;
        if (failedSources >= sources.length && !videoLoaded) {
          heroVideo.style.display = 'none';
          startEmberAnimation();
        }
      });
    });

    heroVideo.addEventListener('error', () => {
      if (!videoLoaded) {
        heroVideo.style.display = 'none';
        startEmberAnimation();
      }
    });

    // Try playing
    const playPromise = heroVideo.play();
    if (playPromise !== undefined) {
      playPromise.catch(() => {
        // Autoplay prevented — show canvas
        if (!videoLoaded) {
          heroVideo.style.display = 'none';
          startEmberAnimation();
        }
      });
    }

    // Safety timeout: if video hasn't loaded in 8 seconds, show fallback
    setTimeout(() => {
      if (!videoLoaded && heroVideo.readyState < 3) {
        heroVideo.style.display = 'none';
        startEmberAnimation();
      }
    }, 8000);
  } else {
    startEmberAnimation();
  }

  // --- Active nav link highlight ---
  const sections = document.querySelectorAll('section[id]');

  function highlightNavLink() {
    const scrollY = window.scrollY + 120;

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute('id');

      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        document.querySelectorAll('.nav-links a').forEach(link => {
          link.classList.remove('active-link');
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active-link');
          }
        });
      }
    });
  }

  window.addEventListener('scroll', highlightNavLink, { passive: true });

  // --- Keyboard accessibility for mobile menu ---
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mobileDrawer.classList.contains('open')) {
      closeMobileMenu();
    }
  });

  // --- Counter animation for stats (if any) ---
  function animateCounter(el, target, duration = 2000) {
    let start = 0;
    const step = target / (duration / 16);

    function update() {
      start += step;
      if (start >= target) {
        el.textContent = target.toLocaleString();
        return;
      }
      el.textContent = Math.floor(start).toLocaleString();
      requestAnimationFrame(update);
    }

    update();
  }

  // Observe stat numbers for counter animation
  const statNumbers = document.querySelectorAll('.stat-number');
  const statObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const target = parseInt(entry.target.dataset.count, 10);
          animateCounter(entry.target, target);
          statObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );

  statNumbers.forEach(el => statObserver.observe(el));

  // ============================================
  // SHOPPING CART & CHECKOUT LOGIC
  // ============================================

  // Dish Data Map
  const dishData = {
    "dish-1": { name: "Truffle Margherita", price: 18, img: "assets/images/pizza.png" },
    "dish-2": { name: "Wagyu Smash Burger", price: 24, img: "assets/images/burger.png" },
    "dish-3": { name: "Omakase Selection", price: 42, img: "assets/images/sushi.png" },
    "dish-4": { name: "Truffle Fettuccine", price: 28, img: "assets/images/pasta.png" },
    "dish-5": { name: "Mediterranean Bowl", price: 16, img: "assets/images/salad.png" },
    "dish-6": { name: "Molten Chocolate Lava", price: 14, img: "assets/images/dessert.png" }
  };

  // State
  let cart = [];
  let promoDiscount = 0; // 0.25 representing 25% off

  // DOM Elements
  const cartDrawer = document.getElementById('cart-drawer');
  const cartOverlay = document.getElementById('cart-drawer-overlay');
  const cartCloseBtn = document.getElementById('cart-drawer-close');
  const navCartBtn = document.getElementById('nav-cart-btn');
  const cartBadge = document.getElementById('cart-badge');
  const cartItemsContainer = document.getElementById('cart-items-container');
  const cartSubtotalEl = document.getElementById('cart-subtotal');
  const cartTotalEl = document.getElementById('cart-total');
  const cartFooter = document.getElementById('cart-drawer-footer');
  const promoInput = document.getElementById('promo-code-input');
  const promoApplyBtn = document.getElementById('promo-apply-btn');
  const promoMessageEl = document.getElementById('promo-message');
  const checkoutBtn = document.getElementById('cart-checkout-btn');
  const emptyBrowseBtn = document.getElementById('cart-empty-browse-btn');

  // Checkout modal elements
  const checkoutOverlay = document.getElementById('checkout-modal-overlay');
  const checkoutCloseBtn = document.getElementById('checkout-modal-close');
  const checkoutForm = document.getElementById('checkout-form');

  // Order status elements
  const orderStatusOverlay = document.getElementById('order-status-overlay');
  const orderStatusCloseBtn = document.getElementById('order-status-close-btn');
  const orderIdVal = document.getElementById('order-id-val');
  const orderProgressFill = document.getElementById('order-progress-fill');
  const orderStatusMsg = document.getElementById('order-status-message');
  const progressSteps = {
    received: document.getElementById('step-received'),
    preparing: document.getElementById('step-preparing'),
    delivering: document.getElementById('step-delivering'),
    arrived: document.getElementById('step-arrived')
  };

  // --- Cart open/close functions ---
  function toggleCartDrawer(isOpen) {
    if (isOpen) {
      cartDrawer.classList.add('open');
      cartOverlay.classList.add('active');
      cartDrawer.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      updateCartUI();
    } else {
      cartDrawer.classList.remove('open');
      cartOverlay.classList.remove('active');
      cartDrawer.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    }
  }

  if (navCartBtn) {
    navCartBtn.addEventListener('click', () => toggleCartDrawer(true));
  }
  if (cartCloseBtn) {
    cartCloseBtn.addEventListener('click', () => toggleCartDrawer(false));
  }
  if (cartOverlay) {
    cartOverlay.addEventListener('click', () => toggleCartDrawer(false));
  }
  if (emptyBrowseBtn) {
    emptyBrowseBtn.addEventListener('click', (e) => {
      e.preventDefault();
      toggleCartDrawer(false);
      const targetEl = document.querySelector('#popular');
      if (targetEl) {
        const offsetTop = targetEl.getBoundingClientRect().top + window.scrollY - 80;
        window.scrollTo({ top: offsetTop, behavior: 'smooth' });
      }
    });
  }

  // --- Nav Order Buttons Smart Logic ---
  const navOrderBtn = document.getElementById('nav-order-btn');
  const mobileOrderBtn = document.getElementById('mobile-order-btn');
  
  function handleOrderClick(e) {
    if (cart.length > 0) {
      e.preventDefault();
      toggleCartDrawer(true);
    }
  }
  
  if (navOrderBtn) navOrderBtn.addEventListener('click', handleOrderClick);
  if (mobileOrderBtn) mobileOrderBtn.addEventListener('click', handleOrderClick);

  // --- Quantity controls & UI render ---
  function updateCartUI() {
    // Calculate totals
    let totalItems = 0;
    let subtotal = 0;

    cartItemsContainer.innerHTML = '';

    if (cart.length === 0) {
      cartItemsContainer.innerHTML = `
        <div class="cart-empty-state">
          <span class="cart-empty-icon">🛒</span>
          <p class="body-text" style="color: var(--color-secondary);">Your cart is empty.</p>
          <a href="#popular" class="btn-primary" id="cart-empty-browse-btn-new" style="margin-top: 8px;">Explore Menu</a>
        </div>
      `;
      
      const newBrowseBtn = document.getElementById('cart-empty-browse-btn-new');
      newBrowseBtn.addEventListener('click', (e) => {
        e.preventDefault();
        toggleCartDrawer(false);
        const targetEl = document.querySelector('#popular');
        if (targetEl) {
          const offsetTop = targetEl.getBoundingClientRect().top + window.scrollY - 80;
          window.scrollTo({ top: offsetTop, behavior: 'smooth' });
        }
      });

      cartFooter.style.display = 'none';
      if (cartBadge) cartBadge.textContent = '0';
      return;
    }

    // Populate items
    cart.forEach(item => {
      const dish = dishData[item.id];
      if (!dish) return;

      totalItems += item.qty;
      subtotal += dish.price * item.qty;

      const cartItemEl = document.createElement('div');
      cartItemEl.className = 'cart-item';
      cartItemEl.innerHTML = `
        <img src="${dish.img}" alt="${dish.name}" class="cart-item-img">
        <div class="cart-item-details">
          <h4 class="cart-item-name">${dish.name}</h4>
          <span class="cart-item-price">$${dish.price}</span>
        </div>
        <div class="cart-item-controls">
          <button class="cart-control-btn qty-minus" data-id="${item.id}">-</button>
          <span class="cart-item-qty">${item.qty}</span>
          <button class="cart-control-btn qty-plus" data-id="${item.id}">+</button>
        </div>
        <button class="cart-item-remove" data-id="${item.id}" aria-label="Remove item">&times;</button>
      `;
      cartItemsContainer.appendChild(cartItemEl);
    });

    // Update prices
    const total = subtotal * (1 - promoDiscount);
    cartSubtotalEl.textContent = `$${subtotal.toFixed(2)}`;
    cartTotalEl.textContent = `$${total.toFixed(2)}`;
    
    // Toggle badge and footer
    if (cartBadge) cartBadge.textContent = totalItems;
    cartFooter.style.display = 'block';

    // Add listeners to new control buttons
    document.querySelectorAll('.qty-minus').forEach(btn => {
      btn.addEventListener('click', () => updateQty(btn.dataset.id, -1));
    });
    document.querySelectorAll('.qty-plus').forEach(btn => {
      btn.addEventListener('click', () => updateQty(btn.dataset.id, 1));
    });
    document.querySelectorAll('.cart-item-remove').forEach(btn => {
      btn.addEventListener('click', () => removeCartItem(btn.dataset.id));
    });
  }

  function updateQty(id, delta) {
    const item = cart.find(i => i.id === id);
    if (item) {
      item.qty += delta;
      if (item.qty <= 0) {
        removeCartItem(id);
      } else {
        updateCartUI();
      }
    }
  }

  function removeCartItem(id) {
    cart = cart.filter(i => i.id !== id);
    updateCartUI();
  }

  // --- Add to Cart click handlers ---
  function addToCart(dishId) {
    const existing = cart.find(i => i.id === dishId);
    if (existing) {
      existing.qty++;
    } else {
      cart.push({ id: dishId, qty: 1 });
    }
    updateCartUI();
  }

  // Fly animation helper
  function triggerFlyToCart(event) {
    const btn = event.currentTarget;
    const btnRect = btn.getBoundingClientRect();
    const cartBtn = document.getElementById('nav-cart-btn');
    if (!cartBtn) return;
    const cartRect = cartBtn.getBoundingClientRect();

    const flyItem = document.createElement('div');
    flyItem.className = 'fly-item';
    flyItem.innerText = '+1';
    flyItem.style.left = `${btnRect.left + btnRect.width / 2 - 10}px`;
    flyItem.style.top = `${btnRect.top + btnRect.height / 2 - 10}px`;

    const tx = cartRect.left + cartRect.width / 2 - btnRect.left - btnRect.width / 2;
    const ty = cartRect.top + cartRect.height / 2 - btnRect.top - btnRect.height / 2;

    flyItem.style.setProperty('--tx', `${tx}px`);
    flyItem.style.setProperty('--ty', `${ty}px`);
    flyItem.style.animation = 'flyToCart 0.8s forwards cubic-bezier(0.1, 0.8, 0.3, 1)';

    document.body.appendChild(flyItem);

    setTimeout(() => {
      flyItem.remove();
    }, 850);
  }

  // Set click events for add-cart buttons
  document.querySelectorAll('.btn-add-cart').forEach(btn => {
    btn.addEventListener('click', (e) => {
      // Find the parent dish card ID
      const card = btn.closest('.dish-card');
      if (card && card.id) {
        triggerFlyToCart(e);
        addToCart(card.id);
        // Automatically open drawer for visual confirmation after fly completes
        setTimeout(() => {
          toggleCartDrawer(true);
        }, 800);
      }
    });
  });

  // --- Promo Code Application ---
  if (promoApplyBtn) {
    promoApplyBtn.addEventListener('click', () => {
      const code = promoInput.value.trim().toUpperCase();
      if (code === 'EMBER25') {
        promoDiscount = 0.25;
        promoMessageEl.textContent = 'Discount applied: 25% off!';
        promoMessageEl.className = 'promo-message success';
        updateCartUI();
      } else if (code === '') {
        promoMessageEl.textContent = '';
      } else {
        promoMessageEl.textContent = 'Invalid promo code.';
        promoMessageEl.className = 'promo-message error';
      }
    });
  }

  // --- Checkout Modals Implementation ---
  if (checkoutBtn) {
    checkoutBtn.addEventListener('click', () => {
      toggleCartDrawer(false);
      checkoutOverlay.classList.add('active');
      checkoutOverlay.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    });
  }

  function closeCheckoutModal() {
    checkoutOverlay.classList.remove('active');
    checkoutOverlay.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  if (checkoutCloseBtn) {
    checkoutCloseBtn.addEventListener('click', closeCheckoutModal);
  }
  if (checkoutOverlay) {
    checkoutOverlay.addEventListener('click', (e) => {
      if (e.target === checkoutOverlay) closeCheckoutModal();
    });
  }

  // --- Form submission & Live Delivery tracking simulation ---
  let trackingIntervals = [];

  function simulateDeliveryProgress() {
    // Clear any active simulations
    trackingIntervals.forEach(clearInterval);
    trackingIntervals = [];

    // Reset progress steps
    Object.values(progressSteps).forEach(step => step.classList.remove('active'));
    progressSteps.received.classList.add('active');
    orderProgressFill.style.width = '0%';
    orderStatusMsg.textContent = 'Chef is crafting your wood-fired selections...';

    // Received to Preparing (0s -> 4s)
    const t1 = setTimeout(() => {
      progressSteps.preparing.classList.add('active');
      orderProgressFill.style.width = '33%';
      orderStatusMsg.textContent = 'Our grill master has begun preparing your meal!';
    }, 4000);

    // Preparing to Delivering (4s -> 8s)
    const t2 = setTimeout(() => {
      progressSteps.delivering.classList.add('active');
      orderProgressFill.style.width = '66%';
      orderStatusMsg.textContent = 'Order is with our delivery driver. Hot and fresh on the way!';
    }, 8000);

    // Delivering to Arrived (8s -> 12s)
    const t3 = setTimeout(() => {
      progressSteps.arrived.classList.add('active');
      orderProgressFill.style.width = '100%';
      orderStatusMsg.textContent = 'Arrived! Enjoy your wood-fired culinary experience.';
    }, 12000);

    trackingIntervals.push(t1, t2, t3);
  }

  if (checkoutForm) {
    checkoutForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      // Random Order ID
      const randomId = Math.floor(1000 + Math.random() * 9000);
      orderIdVal.textContent = `#EE-${randomId}`;

      // Open status modal
      closeCheckoutModal();
      orderStatusOverlay.classList.add('active');
      orderStatusOverlay.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';

      // Clear Cart state
      cart = [];
      promoDiscount = 0;
      promoInput.value = '';
      promoMessageEl.textContent = '';
      updateCartUI();

      // Run simulation
      simulateDeliveryProgress();
    });
  }

  function closeOrderStatusModal() {
    orderStatusOverlay.classList.remove('active');
    orderStatusOverlay.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    trackingIntervals.forEach(clearTimeout);
    trackingIntervals = [];
  }

  if (orderStatusCloseBtn) {
    orderStatusCloseBtn.addEventListener('click', closeOrderStatusModal);
  }
  if (orderStatusOverlay) {
    orderStatusOverlay.addEventListener('click', (e) => {
      if (e.target === orderStatusOverlay) closeOrderStatusModal();
    });
  }
});

