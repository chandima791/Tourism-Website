/**
 * Tourism with Chandima — Interactive Frontend Logic
 * Pure Vanilla JavaScript (ES6+), Zero Node.js dependencies
 */

document.addEventListener('DOMContentLoaded', () => {
  // ------------------------------------------------------------------------
  // 1. State & Data Definitions
  // ------------------------------------------------------------------------
  const USD_TO_LKR = 295;
  let currentCurrency = 'USD';

  const packagesData = {
    'cultural-highlands': {
      id: 'cultural-highlands',
      title: 'Cultural Heritage & Misty Highlands',
      duration: '7 Days / 6 Nights',
      badge: 'Best Seller',
      priceUSD: 890,
      route: 'Negombo · Sigiriya · Kandy · Nuwara Eliya · Ella',
      vehicle: 'Private Air-Conditioned Hybrid Sedan or KDH Van',
      image: 'assets/images/ella-train.jpg',
      summary:
        'Journey through 2,500 years of Sri Lankan royal heritage before ascending into emerald tea estates and riding the world-famous highland train to Ella.',
      inclusions: [
        'Private English-speaking licensed chauffeur-guide (Chandima)',
        '6 nights handpicked 4-star & boutique heritage stays with breakfast',
        'Reserved first-class scenic train tickets (Kandy / Nanu Oya to Ella)',
        'Private A/C vehicle, fuel, highway tolls & parking',
        'Bottled mineral water, wet towels & local village lunch stop'
      ],
      itinerary: [
        { day: 'Day 01', title: 'Arrival & Negombo Coastal Welcome', desc: 'Warm airport greeting by Chandima, transfer to a boutique beachside hotel in Negombo, and sunset lagoon stroll.' },
        { day: 'Day 02', title: 'Dambulla Cave Temple & Sigiriya Village Life', desc: 'Explore golden Buddha murals at Dambulla, followed by a traditional bullock-cart & home-cooked clay-pot lunch.' },
        { day: 'Day 03', title: 'Sunrise Ascent of Sigiriya Lion Rock', desc: 'Beat the crowds with an early 6:30 AM climb up the 5th-century sky fortress, then travel via Matale Spice Gardens to Kandy.' },
        { day: 'Day 04', title: 'Sacred Kandy & Kandyan Cultural Dance', desc: 'Visit the Temple of the Sacred Tooth Relic, Royal Botanical Gardens in Peradeniya, and an evening traditional dance performance.' },
        { day: 'Day 05', title: 'Tea Country & Nuwara Eliya', desc: 'Wind past Ramboda Falls, tour a working Ceylon tea factory for fresh tasting, and relax in cool colonial-era Nuwara Eliya.' },
        { day: 'Day 06', title: 'Scenic Highland Train & Nine Arch Bridge', desc: 'Board the iconic blue train through misty peaks into Ella. Walk the Nine Arch Bridge and climb Little Adam’s Peak at sunset.' },
        { day: 'Day 07', title: 'Scenic Descent & Airport Drop-Off', desc: 'Morning tea overlooking Ella Gap before a comfortable return drive to Colombo or Bandaranaike International Airport.' }
      ]
    },
    'wild-ceylon-south': {
      id: 'wild-ceylon-south',
      title: 'Wild Ceylon & Southern Shores',
      duration: '9 Days / 8 Nights',
      badge: 'Wildlife + Coast',
      priceUSD: 1180,
      route: 'Kandy · Ella · Yala National Park · Mirissa · Galle Fort',
      vehicle: 'Private A/C SUV / Luxury Van + Private 4x4 Safari Jeep',
      image: 'assets/images/yala-wildlife.jpg',
      summary:
        'Combine misty mountain trails with thrilling leopard and elephant safaris in Yala, whale watching off Mirissa, and golden sunsets along historic Galle Fort.',
      inclusions: [
        'Chandima as dedicated private chauffeur-guide throughout',
        'Private 4x4 Jeep morning safari with expert tracker in Yala',
        '8 nights boutique eco-lodges & oceanfront stays with breakfast',
        'Galle Fort sunset heritage walking tour with Chandima',
        'All vehicle fuel, expressway tolls & airport transfers'
      ],
      itinerary: [
        { day: 'Day 01', title: 'Colombo to Kandy Heritage', desc: 'Scenic drive into the royal hill capital, visiting Pinnawala riverside and Kandy Lake at twilight.' },
        { day: 'Day 02', title: 'Tea Hills & Ella Highlands', desc: 'Journey through terraced tea estates to Ella, visiting Ravana Falls and enjoying mountain café views.' },
        { day: 'Day 03', title: 'Ella Morning Hike & Drive to Tissamaharama', desc: 'Sunrise walk on Little Adam’s Peak before heading south to the wildlife gateway near Yala.' },
        { day: 'Day 04', title: 'Full Dawn 4x4 Safari in Yala National Park', desc: 'Track elusive Sri Lankan leopards, wild elephants, sloth bears, and peacocks across coastal lagoons.' },
        { day: 'Day 05', title: 'Tropical Transfer to Mirissa Bay', desc: 'Relaxed coastal drive to Mirissa; unwind beneath swaying palms on Coconut Tree Hill at sunset.' },
        { day: 'Day 06', title: 'Blue Whale Cruise & Beachfront Leisure', desc: 'Optional morning ethical whale watching excursion followed by fresh grilled seafood on the sand.' },
        { day: 'Day 07', title: 'Weligama Surf & Stilt Fishermen', desc: 'Try beginner-friendly waves in Weligama Bay and photograph classic southern coastal traditions.' },
        { day: 'Day 08', title: 'UNESCO Galle Dutch Fort Sunset', desc: 'Explore 17th-century cobblestone alleys, boutique galleries, and watch twilight fall beside Galle Lighthouse.' },
        { day: 'Day 09', title: 'Southern Expressway to Airport', desc: 'Smooth coastal highway transfer back to Colombo or Bandaranaike International Airport.' }
      ]
    },
    'grand-odyssey': {
      id: 'grand-odyssey',
      title: 'The Grand Sri Lanka Odyssey',
      duration: '14 Days / 13 Nights',
      badge: 'Signature Loop',
      priceUSD: 1790,
      route: 'Anuradhapura · Sigiriya · Kandy · Nuwara Eliya · Ella · Yala · Mirissa · Galle',
      vehicle: 'Executive A/C Toyota KDH / Luxury Hybrid SUV',
      image: 'assets/images/hero-sigiriya.jpg',
      summary:
        'Our complete island discovery loop: ancient ruined kingdoms, sacred temples, misty tea ridges, wild safaris, and unhurried days on golden southern beaches.',
      inclusions: [
        '14 days private guided touring with Chandima',
        '13 nights curated 4–5 star boutique & heritage accommodation',
        'Private safari jeep in Minneriya & Yala National Parks',
        'Scenic highland train journey & Kandy cultural showcase',
        '24/7 concierge support, local SIM assistance & airport VIP pickup'
      ],
      itinerary: [
        { day: 'Days 01–02', title: 'Negombo & Ancient Anuradhapura', desc: 'Ease into island time before discovering giant brick stupas and the sacred Sri Maha Bodhi tree.' },
        { day: 'Days 03–04', title: 'Sigiriya Lion Rock & Polonnaruwa', desc: 'Climb Sigiriya at dawn, cycle around medieval Polonnaruwa ruins, and spot elephant herds at Minneriya.' },
        { day: 'Days 05–06', title: 'Dambulla Caves & Sacred Kandy', desc: 'Visit golden cave shrines, spice groves, and experience evening drumming at the Temple of the Tooth.' },
        { day: 'Days 07–09', title: 'Nuwara Eliya Tea Trails & Ella', desc: 'Stay inside a historic tea planter bungalow, ride the scenic mountain train, and hike Ella Rock.' },
        { day: 'Days 10–11', title: 'Yala Safari Wilderness', desc: 'Two immersive game drives in Yala National Park with an experienced wildlife spotter.' },
        { day: 'Days 12–14', title: 'Mirissa Palms, Galle Fort & Departure', desc: 'Three relaxing coastal nights between Mirissa Beach and historic Galle Fort before airport transfer.' }
      ]
    },
    'tea-coast-escape': {
      id: 'tea-coast-escape',
      title: 'Tea Highlands & Coastal Escape',
      duration: '4 Days / 3 Nights',
      badge: 'Short Break',
      priceUSD: 520,
      route: 'Colombo · Ella · Udawalawe · Galle Fort',
      vehicle: 'Private A/C Sedan or Premium SUV',
      image: 'assets/images/galle-coast.jpg',
      summary:
        'Short on time? Experience Sri Lanka’s dramatic contrasts in four unforgettable days — highland train vistas, wild elephants, and historic ocean ramparts.',
      inclusions: [
        'Private door-to-door chauffeur-guide service with Chandima',
        '3 nights handpicked scenic boutique stays with breakfast',
        'Udawalawe Elephant Safari in a private open-top 4x4 jeep',
        'Flexible pacing tailored for couples, solo travelers & families'
      ],
      itinerary: [
        { day: 'Day 01', title: 'Colombo to Ella Highlands', desc: 'Scenic mountain climb into Ella with waterfall stops and sunset dinner overlooking Ella Gap.' },
        { day: 'Day 02', title: 'Nine Arch Bridge & Udawalawe Safari', desc: 'Morning walk along the iconic viaduct before an afternoon elephant safari in Udawalawe National Park.' },
        { day: 'Day 03', title: 'South Coast & Galle Fort Twilight', desc: 'Drive to the southern beaches, swim in warm turquoise waters, and tour historic Galle Dutch Fort.' },
        { day: 'Day 04', title: 'Coastal Coffee & Airport Transfer', desc: 'Relaxed brunch inside the Fort ramparts and expressway transfer to Colombo or airport.' }
      ]
    }
  };

  // ------------------------------------------------------------------------
  // 2. Navigation Bar Scroll & Mobile Drawer
  // ------------------------------------------------------------------------
  const header = document.getElementById('site-header');
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const mobileLinks = document.querySelectorAll('.mobile-nav-link');

  const handleNavScroll = () => {
    if (!header) return;
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', handleNavScroll, { passive: true });
  handleNavScroll();

  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => {
      const isOpen = !mobileMenu.classList.contains('hidden');
      mobileMenu.classList.toggle('hidden');
      mobileMenuBtn.setAttribute('aria-expanded', String(!isOpen));
    });

    mobileLinks.forEach((link) => {
      link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // ------------------------------------------------------------------------
  // 3. Currency Switcher (USD <-> LKR) & Live Pricing
  // ------------------------------------------------------------------------
  const currencyButtons = document.querySelectorAll('.currency-btn');
  const priceElements = document.querySelectorAll('[data-price-usd]');

  function formatPrice(usdAmount) {
    if (currentCurrency === 'LKR') {
      const lkr = Math.round((usdAmount * USD_TO_LKR) / 500) * 500;
      return `LKR ${lkr.toLocaleString('en-US')}`;
    }
    return `$${usdAmount.toLocaleString('en-US')}`;
  }

  function updateAllPrices() {
    priceElements.forEach((el) => {
      const usd = Number(el.getAttribute('data-price-usd'));
      if (!Number.isNaN(usd)) {
        el.textContent = formatPrice(usd);
      }
    });
    updateBookingEstimate();
  }

  currencyButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const selected = btn.getAttribute('data-currency');
      if (!selected || selected === currentCurrency) return;
      currentCurrency = selected;
      currencyButtons.forEach((b) => {
        b.classList.toggle('active', b.getAttribute('data-currency') === selected);
      });
      updateAllPrices();
    });
  });

  // ------------------------------------------------------------------------
  // 4. Hero Quick Finder (Filters & Jumps to Packages)
  // ------------------------------------------------------------------------
  const heroSearchForm = document.getElementById('hero-search-form');
  if (heroSearchForm) {
    heroSearchForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const interest = document.getElementById('hero-interest')?.value || 'all';
      const duration = document.getElementById('hero-duration')?.value || 'all';
      const guests = document.getElementById('hero-guests')?.value || '2';

      // Pre-fill booking form guests too
      const bookingGuests = document.getElementById('booking-guests');
      if (bookingGuests) bookingGuests.value = guests;

      // Highlight matching package card
      const packageCards = document.querySelectorAll('.package-card');
      let matchedAny = false;

      packageCards.forEach((card) => {
        const cardThemes = (card.getAttribute('data-themes') || '').split(',');
        const cardDuration = card.getAttribute('data-duration-group') || '';
        const themeMatch = interest === 'all' || cardThemes.includes(interest);
        const durationMatch = duration === 'all' || cardDuration === duration;

        if (themeMatch && durationMatch) {
          card.classList.remove('opacity-45', 'scale-[0.98]');
          card.classList.add('ring-2', 'ring-[#d4a359]');
          matchedAny = true;
        } else {
          card.classList.remove('ring-2', 'ring-[#d4a359]');
          card.classList.add('opacity-45', 'scale-[0.98]');
        }
      });

      // Reset highlight if nothing strictly matched both filters
      if (!matchedAny) {
        packageCards.forEach((card) => {
          card.classList.remove('opacity-45', 'scale-[0.98]', 'ring-2', 'ring-[#d4a359]');
        });
      }

      const packagesSection = document.getElementById('packages');
      if (packagesSection) {
        packagesSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      updateBookingEstimate();
    });
  }

  // Clear package highlight button if user clicks reset or interacts
  const resetPackageFilterBtn = document.getElementById('reset-package-filter');
  if (resetPackageFilterBtn) {
    resetPackageFilterBtn.addEventListener('click', () => {
      document.querySelectorAll('.package-card').forEach((card) => {
        card.classList.remove('opacity-45', 'scale-[0.98]', 'ring-2', 'ring-[#d4a359]');
      });
    });
  }

  // ------------------------------------------------------------------------
  // 5. Destination Category Filtering
  // ------------------------------------------------------------------------
  const destFilterBtns = document.querySelectorAll('.dest-filter-btn');
  const destCards = document.querySelectorAll('.destination-card');

  destFilterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const category = btn.getAttribute('data-filter');
      destFilterBtns.forEach((b) => b.classList.toggle('active', b === btn));

      destCards.forEach((card) => {
        const cardCat = card.getAttribute('data-category');
        const show = category === 'all' || cardCat === category;
        card.style.display = show ? '' : 'none';
      });
    });
  });

  // ------------------------------------------------------------------------
  // 6. Tour Package Itinerary Modal
  // ------------------------------------------------------------------------
  const modal = document.getElementById('itinerary-modal');
  const modalCloseBtn = document.getElementById('modal-close-btn');
  const modalBookBtn = document.getElementById('modal-book-btn');

  let activeModalPackageId = null;

  function openItineraryModal(pkgId) {
    const pkg = packagesData[pkgId];
    if (!pkg || !modal) return;
    activeModalPackageId = pkgId;

    document.getElementById('modal-badge').textContent = `${pkg.duration} · ${pkg.badge}`;
    document.getElementById('modal-title').textContent = pkg.title;
    document.getElementById('modal-route').textContent = pkg.route;
    document.getElementById('modal-summary').textContent = pkg.summary;
    document.getElementById('modal-vehicle').textContent = pkg.vehicle;
    document.getElementById('modal-image').src = pkg.image;
    document.getElementById('modal-image').alt = pkg.title;

    const priceEl = document.getElementById('modal-price');
    priceEl.setAttribute('data-price-usd', String(pkg.priceUSD));
    priceEl.textContent = formatPrice(pkg.priceUSD);

    const inclusionsList = document.getElementById('modal-inclusions');
    inclusionsList.innerHTML = pkg.inclusions
      .map(
        (item) =>
          `<li class="flex items-start gap-2.5 text-sm text-stone-700"><span class="mt-0.5 text-[#0b2b26] font-bold">✓</span><span>${item}</span></li>`
      )
      .join('');

    const itineraryList = document.getElementById('modal-itinerary-list');
    itineraryList.innerHTML = pkg.itinerary
      .map(
        (step) => `
        <div class="relative pl-6 pb-5 border-l-2 border-[#d4a359]/40 last:pb-0">
          <span class="absolute -left-[7px] top-1 w-3 h-3 rounded-full bg-[#d4a359] ring-4 ring-[#faf7f2]"></span>
          <p class="text-xs font-bold uppercase tracking-wider text-[#b85042]">${step.day}</p>
          <h5 class="font-semibold text-[#0b2b26] text-base mt-0.5">${step.title}</h5>
          <p class="text-sm text-stone-600 mt-1 leading-relaxed">${step.desc}</p>
        </div>`
      )
      .join('');

    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeItineraryModal() {
    if (!modal) return;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('[data-open-package]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const pkgId = btn.getAttribute('data-open-package');
      openItineraryModal(pkgId);
    });
  });

  if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeItineraryModal);
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeItineraryModal();
    });
  }

  if (modalBookBtn) {
    modalBookBtn.addEventListener('click', () => {
      const packageSelect = document.getElementById('booking-package');
      if (packageSelect && activeModalPackageId) {
        packageSelect.value = activeModalPackageId;
        updateBookingEstimate();
      }
      closeItineraryModal();
      document.getElementById('book')?.scrollIntoView({ behavior: 'smooth' });
    });
  }

  // Also handle direct "Select Tour" buttons on package cards
  document.querySelectorAll('[data-select-package]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const pkgId = btn.getAttribute('data-select-package');
      const packageSelect = document.getElementById('booking-package');
      if (packageSelect && pkgId) {
        packageSelect.value = pkgId;
        updateBookingEstimate();
      }
      document.getElementById('book')?.scrollIntoView({ behavior: 'smooth' });
    });
  });

  // ------------------------------------------------------------------------
  // 7. Photo Gallery Lightbox
  // ------------------------------------------------------------------------
  const galleryItems = Array.from(document.querySelectorAll('.gallery-item'));
  const lightbox = document.getElementById('lightbox-modal');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxTitle = document.getElementById('lightbox-title');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxCounter = document.getElementById('lightbox-counter');
  const lightboxClose = document.getElementById('lightbox-close');
  const lightboxPrev = document.getElementById('lightbox-prev');
  const lightboxNext = document.getElementById('lightbox-next');

  let currentLightboxIndex = 0;

  function showLightboxImage(index) {
    if (!galleryItems.length || !lightbox) return;
    currentLightboxIndex = (index + galleryItems.length) % galleryItems.length;
    const item = galleryItems[currentLightboxIndex];
    const img = item.querySelector('img');
    const title = item.getAttribute('data-title') || '';
    const caption = item.getAttribute('data-caption') || '';

    if (img) {
      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt;
    }
    lightboxTitle.textContent = title;
    lightboxCaption.textContent = caption;
    lightboxCounter.textContent = `${currentLightboxIndex + 1} / ${galleryItems.length}`;
  }

  function openLightbox(index) {
    if (!lightbox) return;
    showLightboxImage(index);
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  galleryItems.forEach((item, idx) => {
    item.addEventListener('click', () => openLightbox(idx));
  });

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightboxPrev) lightboxPrev.addEventListener('click', () => showLightboxImage(currentLightboxIndex - 1));
  if (lightboxNext) lightboxNext.addEventListener('click', () => showLightboxImage(currentLightboxIndex + 1));
  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (lightbox?.classList.contains('open')) {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showLightboxImage(currentLightboxIndex - 1);
      if (e.key === 'ArrowRight') showLightboxImage(currentLightboxIndex + 1);
    } else if (modal?.classList.contains('open') && e.key === 'Escape') {
      closeItineraryModal();
    }
  });

  // ------------------------------------------------------------------------
  // 8. Testimonials Slider
  // ------------------------------------------------------------------------
  const slides = document.querySelectorAll('.testimonial-slide');
  const dots = document.querySelectorAll('.testimonial-dot');
  const prevReviewBtn = document.getElementById('prev-review');
  const nextReviewBtn = document.getElementById('next-review');
  let activeSlide = 0;

  function renderSlide(idx) {
    if (!slides.length) return;
    activeSlide = (idx + slides.length) % slides.length;
    slides.forEach((slide, i) => {
      slide.classList.toggle('hidden', i !== activeSlide);
    });
    dots.forEach((dot, i) => {
      dot.classList.toggle('bg-[#d4a359]', i === activeSlide);
      dot.classList.toggle('w-8', i === activeSlide);
      dot.classList.toggle('bg-white/30', i !== activeSlide);
      dot.classList.toggle('w-2.5', i !== activeSlide);
    });
  }

  if (prevReviewBtn) prevReviewBtn.addEventListener('click', () => renderSlide(activeSlide - 1));
  if (nextReviewBtn) nextReviewBtn.addEventListener('click', () => renderSlide(activeSlide + 1));
  dots.forEach((dot, i) => dot.addEventListener('click', () => renderSlide(i)));

  let sliderTimer = setInterval(() => renderSlide(activeSlide + 1), 6500);
  const testimonialContainer = document.getElementById('testimonial-carousel');
  if (testimonialContainer) {
    testimonialContainer.addEventListener('mouseenter', () => clearInterval(sliderTimer));
    testimonialContainer.addEventListener('mouseleave', () => {
      sliderTimer = setInterval(() => renderSlide(activeSlide + 1), 6500);
    });
  }

  // ------------------------------------------------------------------------
  // 9. Interactive Booking Form, Live Estimator & WhatsApp Builder
  // ------------------------------------------------------------------------
  const bookingForm = document.getElementById('booking-form');
  const bookingPackage = document.getElementById('booking-package');
  const bookingGuests = document.getElementById('booking-guests');
  const bookingVehicle = document.getElementById('booking-vehicle');
  const estimateAmountEl = document.getElementById('booking-estimate');
  const bookingSuccess = document.getElementById('booking-success');
  const bookingSuccessSummary = document.getElementById('booking-success-summary');
  const resetBookingBtn = document.getElementById('reset-booking-btn');
  const whatsappDirectBtn = document.getElementById('whatsapp-submit-btn');

  function calculateEstimateUSD() {
    const pkgKey = bookingPackage?.value || 'cultural-highlands';
    const guests = Math.max(1, Number(bookingGuests?.value || 2));
    const vehicle = bookingVehicle?.value || 'sedan';

    const basePerPerson = packagesData[pkgKey]?.priceUSD || 850;
    // Slight group discount when 4+ travelers share private transport
    const groupFactor = guests >= 5 ? 0.86 : guests >= 3 ? 0.92 : 1;
    const vehicleSupplement = vehicle === 'suv' ? 95 : vehicle === 'van' ? 120 : 0;

    return Math.round(basePerPerson * guests * groupFactor + vehicleSupplement);
  }

  function updateBookingEstimate() {
    if (!estimateAmountEl) return;
    const totalUSD = calculateEstimateUSD();
    estimateAmountEl.textContent = formatPrice(totalUSD);
  }

  [bookingPackage, bookingGuests, bookingVehicle].forEach((el) => {
    if (el) el.addEventListener('change', updateBookingEstimate);
  });
  updateBookingEstimate();

  function buildInquirySummaryText() {
    const name = document.getElementById('booking-name')?.value.trim() || 'Traveler';
    const country = document.getElementById('booking-country')?.value.trim() || 'International';
    const date = document.getElementById('booking-date')?.value || 'Flexible dates';
    const guests = bookingGuests?.value || '2';
    const pkgKey = bookingPackage?.value || 'cultural-highlands';
    const pkgName = packagesData[pkgKey]?.title || 'Custom Sri Lanka Tour';
    const vehicle = bookingVehicle?.options[bookingVehicle.selectedIndex]?.text || 'Private Vehicle';
    const notes = document.getElementById('booking-notes')?.value.trim() || 'Looking forward to exploring Sri Lanka!';
    const estimate = estimateAmountEl?.textContent || '';

    return `Ayubowan Chandima! I'm ${name} (${country}). I'd like to inquire about "${pkgName}" for ${guests} traveler(s) starting around ${date}. Preferred transport: ${vehicle}. Estimated budget shown: ${estimate}. Notes: ${notes}`;
  }

  if (whatsappDirectBtn) {
    whatsappDirectBtn.addEventListener('click', () => {
      const text = encodeURIComponent(buildInquirySummaryText());
      window.open(`https://wa.me/94771234567?text=${text}`, '_blank', 'noopener');
    });
  }

  if (bookingForm && bookingSuccess) {
    bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('booking-name')?.value.trim() || 'Friend';
      const email = document.getElementById('booking-email')?.value.trim() || '';
      const pkgKey = bookingPackage?.value || 'cultural-highlands';
      const pkgTitle = packagesData[pkgKey]?.title || 'Custom Tour';
      const guests = bookingGuests?.value || '2';

      bookingSuccessSummary.textContent = `Thank you, ${name}! Your tailored inquiry for "${pkgTitle}" (${guests} guest${guests === '1' ? '' : 's'}) has been prepared. Chandima will personally reply to ${email || 'your email'} within 2 hours.`;
      bookingForm.classList.add('hidden');
      bookingSuccess.classList.remove('hidden');
    });
  }

  if (resetBookingBtn && bookingForm && bookingSuccess) {
    resetBookingBtn.addEventListener('click', () => {
      bookingForm.reset();
      updateBookingEstimate();
      bookingSuccess.classList.add('hidden');
      bookingForm.classList.remove('hidden');
    });
  }

  // ------------------------------------------------------------------------
  // 10. Scroll Reveal Animations (IntersectionObserver)
  // ------------------------------------------------------------------------
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }
});
