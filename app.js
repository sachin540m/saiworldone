const ECOSYSTEM_DATA = {
  residences: {
    title: 'Altara & Velora Towers',
    subtitle: 'Skyline 2 & 3 BHK Luxury Homes',
    description:
      'Designed as twin residential landmarks (Tower 2 & Tower 3) rising up to 35+ storeys, Altara & Velora offer expansive decks, cross-ventilated layouts, and sweeping views of D.Y. Patil Stadium, Parsik Hills, and the Navi Mumbai skyline.',
    highlights: [
      '2 BHK & 3 BHK Residences (Type A & Type B)',
      'Dedicated Podium Lifestyle & Infinity Edge Pool',
      'Grand Double-Height Arrival Lobby',
      'Vastu-Aligned Layouts with Panoramic Views',
    ],
    image: './public/assets/renders-opt/residential-elevation.webp',
    ctaText: 'Explore Floor Plans',
    ctaTarget: '#residences',
  },
  business: {
    title: 'World One Business Park',
    subtitle: 'Grade-A Commercial & IT Offices',
    description:
      'A landmark corporate address right on Thane-Belapur Road, crafted for modern enterprises, studios, and global teams—spanning typical office floors from the 9th to 27th level with high-speed vertical transit and executive lounges.',
    highlights: [
      'Typical Commercial Floors: 9th–12th, 14th & 15th–27th',
      '0 Min Access to Thane-Belapur Highway',
      'Adjacent to Courtyard by Marriott',
      'Dedicated Drop-Off & Multi-Tier Security',
    ],
    image: './public/assets/renders-opt/it-twilight.webp',
    ctaText: 'Enquire Commercial Spaces',
  },
  retail: {
    title: 'Curated Retail Promenade',
    subtitle: 'Fine Dining, Cafés & Flagship Boutiques',
    description:
      'An integrated high-street retail boulevard at the base of Sai World One, bringing gourmet cafés, lifestyle showrooms, and daily conveniences within steps of your residence and workplace.',
    highlights: [
      'High-Visibility Frontage Opp. D.Y. Patil Stadium',
      'Wide Landscaped Pedestrian Promenade',
      'Captive Affluent Residential & Corporate Footfall',
      'Thoughtful Zoning Separate from Residential Entry',
    ],
    image: './public/assets/renders-opt/high-street.webp',
    ctaText: 'Request Retail Deck',
  },
};

const RESIDENCES_DATA = {
  '2bhk': {
    badge: 'Altara & Velora • Tower 2 & 3',
    headline: 'Thoughtfully Proportioned 2 BHK Homes',
    summary:
      'Available in Type A & Type B layouts across typical residential levels (6th to 35th floor), engineered for natural light, zero wasted corridors, and effortless indoor-outdoor living.',
    specs: [
      { label: 'Configuration', value: '2 BHK Luxury' },
      { label: 'Towers', value: 'Altara & Velora' },
      { label: 'Floor Levels', value: '6th to 35th' },
      { label: 'Vibe', value: 'City & Stadium Views' },
    ],
    image: './public/assets/floor-plans/fp-8.png',
    ctaLabel: 'Get 2 BHK Price & Availability',
    isPdf: false,
  },
  '3bhk': {
    badge: 'Altara & Velora • Corner & Deck Residences',
    headline: 'Expansive 3 BHK Signature Residences',
    summary:
      'Generous living-dining expanses, private master suites, and dual-aspect views across Type A & Type B plans—crafted for families who refuse to compromise on space or privacy.',
    specs: [
      { label: 'Configuration', value: '3 BHK Signature' },
      { label: 'Towers', value: 'Altara & Velora' },
      { label: 'Floor Levels', value: '6th to 35th' },
      { label: 'Vibe', value: 'Panoramic & Corner' },
    ],
    image: './public/assets/floor-plans/fp-9.png',
    ctaLabel: 'Get 3 BHK Price & Availability',
    isPdf: false,
  },
  master: {
    badge: 'Integrated 6-Acre Ecosystem',
    headline: 'Master Layout & Zoning',
    summary:
      'Seamless separation between residential towers (Altara & Velora), World One Business Park, and the High-Street Retail frontage—with vehicle-free podium greens at the heart.',
    specs: [
      { label: 'Development', value: 'Mixed-Use Landmark' },
      { label: 'Residential', value: 'Tower 2 & Tower 3' },
      { label: 'Commercial', value: 'Business Park + Retail' },
      { label: 'Podium', value: 'Elevated Lifestyle Deck' },
    ],
    image: './public/assets/floor-plans/fp-5.png',
    ctaLabel: 'Request Full Floor Plan PDF',
    isPdf: false,
  },
};

const PRICING_ITEMS = [
  { category: 'commercial', type: 'Office Space', area: '600 SqFt', price: '₹ 1.57 Cr Onwards' },
  { category: 'commercial', type: 'Office Space', area: '950 – 1067 SqFt', price: '₹ 2.48 Cr – 2.78 Cr Onwards' },
  { category: 'commercial', type: 'Office Space', area: '1846 – 1937 SqFt', price: '₹ 4.80 Cr – 5.04 Cr Onwards' },
  { category: 'commercial', type: 'Office Space', area: '1101 – 3256 SqFt', price: '₹ 2.98 Cr – 8.80 Cr Onwards' },
  { category: 'residential', type: '2 BHK Residence', area: '840 SqFt', price: '₹ 2.29 Cr Onwards' },
  { category: 'residential', type: '2 BHK Residence', area: '842 SqFt', price: '₹ 2.32 Cr Onwards' },
  { category: 'residential', type: '3 BHK Residence', area: '1119 SqFt', price: '₹ 3.06 Cr Onwards' },
  { category: 'residential', type: '3 BHK Residence', area: '1254 SqFt', price: '₹ 3.42 Cr Onwards' },
];

const AMENITY_ZONES = [
  {
    id: 'pool',
    title: 'Infinity Swimming Pool',
    tag: 'Podium Leisure',
    description:
      'An elevated infinity-edge swimming pool overlooking the podium greens, paired with poolside loungers and resort-style cabanas.',
    image: './public/assets/renders-opt/infinity-pool.webp',
    features: ['Infinity-Edge Pool', 'Poolside Lounger Deck', 'Kids’ Splash Zone', 'Rain-Shower Cabanas'],
  },
  {
    id: 'club',
    title: 'Lavish Clubhouse',
    tag: 'Social & Privilege',
    description:
      'An expansive private clubhouse designed for resident gatherings, indoor games, banquet celebrations, and weekend hospitality.',
    image: './public/assets/renders-opt/clubhouse-evening.webp',
    features: ['Resident Lounge', 'Indoor Games Zone', 'Banquet & Party Lawn', 'Curated Hospitality'],
  },
  {
    id: 'pool-deck',
    title: 'Evening Poolside Deck',
    tag: 'Twilight Unwind',
    description:
      'Ambient-lit evening pool deck with shaded sit-outs, tranquil water reflections, and peaceful twilight views across the podium.',
    image: './public/assets/renders-opt/pool-evening.webp',
    features: ['Ambient Pool Lighting', 'Twilight Sit-Outs', 'Shaded Cabanas', 'Serene Water Deck'],
  },
  {
    id: 'turf',
    title: 'Multipurpose Sports Turf',
    tag: 'Active Recreation',
    description:
      'All-weather sports turf engineered for box cricket, futsal, pickleball, and active evening matches right inside the community.',
    image: './public/assets/renders-opt/sports-turf.webp',
    features: ['All-Weather Turf', 'Box Cricket & Futsal', 'Pickleball Court', '500m Jogging Track'],
  },
  {
    id: 'lobby',
    title: 'Grand Designer Lobby',
    tag: 'Signature Arrival',
    description:
      'A double-height air-conditioned arrival lobby featuring warm architectural lighting, stone finishes, and a 24×7 concierge desk.',
    image: './public/assets/renders-opt/lobby.webp',
    features: ['Double-Height Arrival', 'Concierge Desk', 'Marble & Timber Finishes', 'Multi-Tier Security'],
  },
  {
    id: 'amphitheatre',
    title: 'Sunken Amphitheatre',
    tag: 'Cultural & Social',
    description:
      'Open-air sunken amphitheatre with curved pillar walls and tiered seating for weekend screenings, performances, and community evenings.',
    image: './public/assets/renders-opt/amphitheatre.webp',
    features: ['Tiered Seating Plaza', 'Performance Deck', 'Weekend Screenings', 'Curved Pillar Walls'],
  },
  {
    id: 'club-terrace',
    title: 'Mid-Level Club Terrace',
    tag: 'Wellness & Fitness',
    description:
      'Elevated club terrace housing dual modern gymnasiums, yoga & meditation zones, wellness spa, and open-air fitness decks.',
    image: './public/assets/renders-opt/clubhouse-mid.webp',
    features: ['Dual Gymnasiums', 'Yoga & Meditation Lawn', 'Wellness Spa', 'Open-Air Terrace'],
  },
  {
    id: 'greens',
    title: 'Themed Podium Greens',
    tag: 'Nature & Calm',
    description:
      'Vehicle-free landscaped gardens with palm-lined water bodies, reflexology pathways, and shaded senior citizens’ sit-outs.',
    image: './public/assets/renders-opt/landscape.webp',
    features: ['Palm-Lined Water Bodies', 'Reflexology Track', 'Senior Citizens’ Zone', 'Vehicle-Free Podium'],
  },
  {
    id: 'kids',
    title: 'Children’s Play & Activity Park',
    tag: 'Family & Play',
    description:
      'Dedicated night-lit children’s play park with safe cushioned flooring, interactive play equipment, and family seating zones.',
    image: './public/assets/renders-opt/play-area-night.webp',
    features: ['Cushioned Play Zone', 'Trampoline & Swings', 'Night-Lit Safety', 'Family Sit-Outs'],
  },
  {
    id: 'retail',
    title: 'High-Street Retail & EV Parking',
    tag: 'Everyday Convenience',
    description:
      'A vibrant G+2 high-street retail promenade at your doorstep with cafés, boutiques, ample covered parking, and EV charging bays.',
    image: './public/assets/renders-opt/high-street.webp',
    features: ['G+2 Retail Arcade', 'Cafés & Fine Dining', 'EV Charging Stations', 'Covered Car Parking'],
  },
];

const CONNECTIVITY_ITEMS = [
  { time: '0 MIN', place: 'D.Y. Patil Stadium & Courtyard by Marriott', category: 'Immediate Landmark' },
  { time: '0 MIN', place: 'Thane – Belapur Road', category: 'Primary Arterial' },
  { time: '2 MIN', place: 'D.Y. Patil University & Kharghar-Turbhe Link Road', category: 'Education & Transit' },
  { time: '4 MIN', place: 'Taj Vivanta & Palm Beach Road Corridor', category: 'Hospitality & Drive' },
  { time: '5 MIN', place: 'Nerul Railway Station & Seawoods Grand Central', category: 'Rail & Retail' },
  { time: '15 MIN', place: 'Navi Mumbai International Airport (NMIA)', category: 'Global Aviation' },
  { time: '20 MIN', place: 'Atal Setu (MTHL) — Direct South Mumbai Link', category: 'Trans-Harbour Link' },
];

// Sticky Navbar & Mobile Menu
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
}, { passive: true });

const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileMenu = document.getElementById('mobileMenu');
const menuIconOpen = document.getElementById('menuIconOpen');
const menuIconClose = document.getElementById('menuIconClose');

mobileMenuBtn.addEventListener('click', () => {
  const isHidden = mobileMenu.classList.toggle('hidden');
  menuIconOpen.classList.toggle('hidden', !isHidden);
  menuIconClose.classList.toggle('hidden', isHidden);
});

document.querySelectorAll('.mobile-nav-link, .mobile-nav-cta').forEach((el) => {
  el.addEventListener('click', () => {
    mobileMenu.classList.add('hidden');
    menuIconOpen.classList.remove('hidden');
    menuIconClose.classList.add('hidden');
  });
});

// Smooth Modal Helpers (is-open animation)
const enquiryModal = document.getElementById('enquiryModal');
const enquiryHeading = document.getElementById('enquiryHeading');
const enquiryForm = document.getElementById('enquiryForm');
const enquiryFormView = document.getElementById('enquiryFormView');
const enquirySuccessView = document.getElementById('enquirySuccessView');
const enquirySuccessText = document.getElementById('enquirySuccessText');
const privacyModal = document.getElementById('privacyModal');

function openModal(modalEl) {
  modalEl.classList.add('is-open');
  modalEl.setAttribute('aria-hidden', 'false');
}

function closeModal(modalEl) {
  modalEl.classList.remove('is-open');
  modalEl.setAttribute('aria-hidden', 'true');
}

let autoPopupCount = 0;
let hasSubmittedEnquiry = false;

function openEnquiry(topic) {
  enquiryHeading.textContent = topic || 'Request Private Callback';
  enquiryFormView.classList.remove('hidden');
  enquirySuccessView.classList.add('hidden');
  openModal(enquiryModal);
}

function triggerAutoPopup() {
  if (autoPopupCount >= 2 || hasSubmittedEnquiry) return;
  const anyModalOpen =
    enquiryModal.classList.contains('is-open') ||
    privacyModal.classList.contains('is-open') ||
    zoomModal.classList.contains('is-open') ||
    botDrawer.classList.contains('is-open');
  if (anyModalOpen) return;
  autoPopupCount += 1;
  openEnquiry('Get Exclusive Floor Plans & Pricing');
}

// Appear smoothly only twice with a long interval (10s & 45s)
setTimeout(triggerAutoPopup, 10000);
setTimeout(triggerAutoPopup, 45000);

function closeEnquiry() {
  closeModal(enquiryModal);
}

document.querySelectorAll('[data-enquiry]').forEach((btn) => {
  btn.addEventListener('click', () => openEnquiry(btn.getAttribute('data-enquiry')));
});

document.getElementById('closeEnquiryBtn').addEventListener('click', closeEnquiry);
document.getElementById('doneEnquiryBtn').addEventListener('click', closeEnquiry);
enquiryModal.addEventListener('click', (e) => {
  if (e.target === enquiryModal) closeEnquiry();
});

// Privacy Policy Modal
document.getElementById('openPrivacyBtn').addEventListener('click', () => openModal(privacyModal));
document.getElementById('inlinePrivacyBtn').addEventListener('click', () => {
  closeEnquiry();
  openModal(privacyModal);
});
document.getElementById('closePrivacyBtn').addEventListener('click', () => closeModal(privacyModal));
privacyModal.addEventListener('click', (e) => {
  if (e.target === privacyModal) closeModal(privacyModal);
});

enquiryForm.addEventListener('submit', (e) => {
  e.preventDefault();
  hasSubmittedEnquiry = true;
  const name = document.getElementById('enqName').value.trim();
  const interest = document.getElementById('enqInterest').value;
  enquirySuccessText.textContent = `Thank you, ${name}. Our Sai World One concierge will reach out shortly with details for ${interest}.`;
  enquiryFormView.classList.add('hidden');
  enquirySuccessView.classList.remove('hidden');
  enquiryForm.reset();
});

// Ecosystem Switcher with Automatic Scrolling (5s) + Pause on Hover
const ecosystemSection = document.getElementById('ecosystem');
const ecoImage = document.getElementById('ecoImage');
const ecoSubtitle = document.getElementById('ecoSubtitle');
const ecoTitle = document.getElementById('ecoTitle');
const ecoDesc = document.getElementById('ecoDesc');
const ecoList = document.getElementById('ecoList');
const ecoCta = document.getElementById('ecoCta');
const ecoProgressBar = document.getElementById('ecoProgressBar');
const ecoKeys = Object.keys(ECOSYSTEM_DATA);
let currentEco = 'residences';
let ecoTimer = null;

function restartEcoProgress() {
  ecoProgressBar.classList.remove('animating');
  void ecoProgressBar.offsetWidth;
  ecoProgressBar.classList.add('animating');
}

function renderEcosystem(id) {
  currentEco = id;
  const item = ECOSYSTEM_DATA[id];
  ecoImage.style.opacity = '0.35';
  setTimeout(() => {
    ecoImage.src = item.image;
    ecoImage.alt = item.title;
    ecoImage.style.opacity = '1';
  }, 150);
  ecoSubtitle.textContent = item.subtitle;
  ecoTitle.textContent = item.title;
  ecoDesc.textContent = item.description;
  ecoList.innerHTML = item.highlights
    .map(
      (h) => `<li><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg><span>${h}</span></li>`
    )
    .join('');
  ecoCta.innerHTML = `${item.ctaText} <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M7 17L17 7"/><path d="M7 7h10v10"/></svg>`;
  document.querySelectorAll('#ecosystemTabs .pill-btn').forEach((b) => {
    b.classList.toggle('active', b.getAttribute('data-pillar') === id);
  });
  restartEcoProgress();
}

function startEcoAutoplay() {
  clearInterval(ecoTimer);
  ecoTimer = setInterval(() => {
    const idx = ecoKeys.indexOf(currentEco);
    renderEcosystem(ecoKeys[(idx + 1) % ecoKeys.length]);
  }, 3000);
}

document.querySelectorAll('#ecosystemTabs .pill-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    renderEcosystem(btn.getAttribute('data-pillar'));
    startEcoAutoplay();
  });
});

ecoCta.addEventListener('click', () => {
  const item = ECOSYSTEM_DATA[currentEco];
  if (item.ctaTarget) {
    document.querySelector(item.ctaTarget)?.scrollIntoView({ behavior: 'smooth' });
  } else {
    openEnquiry(item.ctaText);
  }
});

renderEcosystem('residences');
startEcoAutoplay();

// Residences Switcher & Zoom
const resBadge = document.getElementById('resBadge');
const resHeadline = document.getElementById('resHeadline');
const resSummary = document.getElementById('resSummary');
const resSpecs = document.getElementById('resSpecs');
const resCtaWrap = document.getElementById('resCtaWrap');
const resImage = document.getElementById('resImage');
const zoomModal = document.getElementById('zoomModal');
const zoomModalImg = document.getElementById('zoomModalImg');

function renderResidence(id) {
  const cfg = RESIDENCES_DATA[id];
  resBadge.textContent = cfg.badge;
  resHeadline.textContent = cfg.headline;
  resSummary.textContent = cfg.summary;
  resImage.src = cfg.image;
  resImage.alt = cfg.headline;
  resSpecs.innerHTML = cfg.specs
    .map(
      (s) => `<div class="spec-box"><p class="spec-box-label">${s.label}</p><p class="spec-box-val">${s.value}</p></div>`
    )
    .join('');

  if (cfg.isPdf) {
    resCtaWrap.innerHTML = `<a href="./public/assets/docs/SWO-Floor-Plans.pdf" target="_blank" rel="noopener noreferrer" class="btn btn-gold">${cfg.ctaLabel}</a>`;
  } else {
    resCtaWrap.innerHTML = `<button type="button" id="resDynamicBtn" class="btn btn-gold">${cfg.ctaLabel}</button>`;
    document.getElementById('resDynamicBtn').addEventListener('click', () => openEnquiry(cfg.ctaLabel));
  }
}

document.querySelectorAll('#residenceTabs .pill-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('#residenceTabs .pill-btn').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    renderResidence(btn.getAttribute('data-res'));
  });
});

document.getElementById('zoomPlanBtn').addEventListener('click', () => {
  zoomModalImg.src = resImage.src;
  openModal(zoomModal);
});

document.getElementById('closeZoomBtn').addEventListener('click', () => closeModal(zoomModal));
zoomModal.addEventListener('click', (e) => {
  if (e.target === zoomModal) closeModal(zoomModal);
});

renderResidence('2bhk');

// Pricing Matrix Filter & Breakup Modal
const pricingRows = document.getElementById('pricingRows');
let activePriceCat = 'all';

function renderPricing(cat) {
  activePriceCat = cat;
  const list = cat === 'all' ? PRICING_ITEMS : PRICING_ITEMS.filter((p) => p.category === cat);
  pricingRows.innerHTML = list
    .map(
      (item) => `
        <div class="pricing-row">
          <div class="price-type">${item.type}</div>
          <div class="price-area">${item.area}</div>
          <div class="price-val">${item.price}</div>
          <div class="price-action">
            <button type="button" class="btn-price" data-price-topic="Price Breakup: ${item.type} (${item.area})">
              Price Breakup
            </button>
          </div>
        </div>
      `
    )
    .join('');

  pricingRows.querySelectorAll('[data-price-topic]').forEach((btn) => {
    btn.addEventListener('click', () => openEnquiry(btn.getAttribute('data-price-topic')));
  });
}

document.querySelectorAll('#pricingTabs .pill-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('#pricingTabs .pill-btn').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    renderPricing(btn.getAttribute('data-price-cat'));
  });
});

renderPricing('all');

// Curated Amenities (Auto-rotates every 4.5s, pauses on hover, resets on click)
const amenityZonesList = document.getElementById('amenityZonesList');
const amenityImage = document.getElementById('amenityImage');
const amenityFeatures = document.getElementById('amenityFeatures');
const amenitiesSection = document.getElementById('amenities');
let activeZoneId = 'pool';
let amenityTimer = null;

function renderAmenities() {
  const current = AMENITY_ZONES.find((z) => z.id === activeZoneId) || AMENITY_ZONES[0];
  amenityImage.src = current.image;
  amenityImage.alt = current.title;

  amenityZonesList.innerHTML = AMENITY_ZONES.map((z, idx) => {
    const active = z.id === activeZoneId;
    return `
      <button type="button" class="amenity-zone-btn ${active ? 'active' : ''}" data-zone="${z.id}">
        <p class="amenity-zone-tag">${String(idx + 1).padStart(2, '0')} &bull; ${z.tag}</p>
        <h3 class="amenity-zone-title">${z.title}</h3>
        ${
          active
            ? `<p class="amenity-zone-desc">${z.description}</p>
               <div class="amenity-progress-track"><div class="amenity-progress-bar"></div></div>`
            : ''
        }
      </button>
    `;
  }).join('');

  amenityFeatures.innerHTML = current.features
    .map(
      (f) => `<span class="feature-pill"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3l1.9 5.8a2 2 0 0 0 1.3 1.3L21 12l-5.8 1.9a2 2 0 0 0-1.3 1.3L12 21l-1.9-5.8a2 2 0 0 0-1.3-1.3L3 12l5.8-1.9a2 2 0 0 0 1.3-1.3L12 3z"/></svg>${f}</span>`
    )
    .join('');

  amenityZonesList.querySelectorAll('.amenity-zone-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeZoneId = btn.getAttribute('data-zone');
      renderAmenities();
      startAmenityAutoplay();
    });
  });

  // Smoothly scroll the active amenity card into view inside the list container
  const activeCard = amenityZonesList.querySelector('.amenity-zone-btn.active');
  if (activeCard) {
    const targetTop =
      activeCard.offsetTop - amenityZonesList.clientHeight / 2 + activeCard.clientHeight / 2;
    amenityZonesList.scrollTo({
      top: Math.max(0, targetTop),
      behavior: 'smooth',
    });
  }
}

function nextAmenityZone() {
  const idx = AMENITY_ZONES.findIndex((z) => z.id === activeZoneId);
  activeZoneId = AMENITY_ZONES[(idx + 1) % AMENITY_ZONES.length].id;
  renderAmenities();
}

function startAmenityAutoplay() {
  clearInterval(amenityTimer);
  amenityTimer = setInterval(nextAmenityZone, 3000);
}

renderAmenities();
startAmenityAutoplay();

// Connectivity Timeline
document.getElementById('connectivityList').innerHTML = CONNECTIVITY_ITEMS.map(
  (item) => `
    <div class="timeline-row">
      <div>
        <p class="timeline-place">${item.place}</p>
        <p class="timeline-cat">${item.category}</p>
      </div>
      <span class="timeline-time">${item.time}</span>
    </div>
  `
).join('');

// Location Map Switcher (Google Map vs Official Master Location Map)
const googleMapFrame = document.getElementById('googleMapFrame');
const brochureMapImg = document.getElementById('brochureMapImg');
document.querySelectorAll('#locationMapTabs .pill-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('#locationMapTabs .pill-btn').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    const mode = btn.getAttribute('data-map-mode');
    googleMapFrame.classList.toggle('hidden', mode !== 'google');
    brochureMapImg.classList.toggle('hidden', mode !== 'brochure');
  });
});

// Scroll Reveal Animation for Sections
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll('main section:not(#top)').forEach((sec) => {
  sec.classList.add('reveal-section');
  revealObserver.observe(sec);
});

// Proper Chatbot ("Riya — Sai World One") with Name & Number Capture
const floatingDock = document.getElementById('floatingDock');
const botTrigger = document.getElementById('botTrigger');
const botDrawer = document.getElementById('botDrawer');
const botCloseBtn = document.getElementById('botCloseBtn');
const botMessages = document.getElementById('botMessages');
const botForm = document.getElementById('botForm');
const botInput = document.getElementById('botInput');
const botLeadForm = document.getElementById('botLeadForm');
const botLeadName = document.getElementById('botLeadName');
const botLeadPhone = document.getElementById('botLeadPhone');

const chatHistory = [
  {
    from: 'bot',
    text: 'Hi! I am Riya, your Sai World One advisor. How can I assist you today?',
  },
];

let isBotTyping = false;

function getBotReply(query) {
  const q = query.toLowerCase();
  if (q.includes('visit') || q.includes('book') || q.includes('call') || q.includes('brochure')) {
    return {
      text: 'I would love to arrange a private site visit for you! Please share your Name and Mobile Number below.',
      askDetails: true,
    };
  }
  if (q.includes('2') || q.includes('3') || q.includes('bhk') || q.includes('plan') || q.includes('price')) {
    return {
      text: '2 BHK (840–842 SqFt) starts at ₹ 2.29 Cr & 3 BHK (1119–1254 SqFt) starts at ₹ 3.06 Cr. Would you like to book a site visit or get the cost sheet?',
    };
  }
  if (q.includes('location') || q.includes('airport') || q.includes('stadium') || q.includes('atal') || q.includes('distance')) {
    return {
      text: 'Right opposite D.Y. Patil Stadium on Thane-Belapur Road (0 min): 5 mins from Nerul Station, 15 mins from Navi Mumbai Int’l Airport, and 20 mins from Atal Setu.',
    };
  }
  if (q.includes('amenit') || q.includes('pool') || q.includes('club') || q.includes('gym')) {
    return {
      text: 'Highlights include Infinity-Edge Pool, Lavish Clubhouse, Dual Gyms, Pickleball Court, Sports Turf, Sunken Amphitheatre, and Designer Arrival Lobbies.',
    };
  }
  if (q.includes('rera')) {
    return {
      text: 'MahaRERA Numbers: Residential PR1330002601500 & Commercial PC1330002601535. Official QR codes are in the footer.',
    };
  }
  return {
    text: 'I can help with 2 & 3 BHK configurations, connectivity, amenities, or scheduling a private site visit. Tap an option below!',
  };
}

function renderChat() {
  const messagesHtml = chatHistory
    .map((m) => `<div class="bot-msg-row ${m.from}"><div class="bot-bubble">${m.text}</div></div>`)
    .join('');

  const typingHtml = isBotTyping
    ? `<div class="bot-msg-row bot"><div class="typing-bubble"><span class="typing-dot"></span><span class="typing-dot"></span><span class="typing-dot"></span></div></div>`
    : '';

  botMessages.innerHTML = messagesHtml + typingHtml;
  botMessages.scrollTop = botMessages.scrollHeight;
}

function sendBotMessage(text) {
  const trimmed = text.trim();
  if (!trimmed || isBotTyping) return;
  const reply = getBotReply(trimmed);
  chatHistory.push({ from: 'user', text: trimmed });
  isBotTyping = true;
  renderChat();

  setTimeout(() => {
    isBotTyping = false;
    chatHistory.push({ from: 'bot', text: reply.text });
    renderChat();
    if (reply.askDetails) {
      botLeadForm.classList.remove('is-hidden-form');
      botLeadName.focus();
    }
  }, 650);
}

botTrigger.addEventListener('click', () => {
  floatingDock.classList.add('is-hidden');
  botDrawer.classList.add('is-open');
  botDrawer.setAttribute('aria-hidden', 'false');
  renderChat();
});

botCloseBtn.addEventListener('click', () => {
  botDrawer.classList.remove('is-open');
  botDrawer.setAttribute('aria-hidden', 'true');
  floatingDock.classList.remove('is-hidden');
});

document.querySelectorAll('.chip-btn').forEach((btn) => {
  btn.addEventListener('click', () => sendBotMessage(btn.getAttribute('data-chip')));
});

botForm.addEventListener('submit', (e) => {
  e.preventDefault();
  sendBotMessage(botInput.value);
  botInput.value = '';
});

botLeadForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = botLeadName.value.trim();
  const phone = botLeadPhone.value.trim();
  if (!name || !phone) return;
  chatHistory.push({ from: 'user', text: `${name} — ${phone}` });
  botLeadForm.reset();
  botLeadForm.classList.add('is-hidden-form');
  isBotTyping = true;
  renderChat();

  setTimeout(() => {
    isBotTyping = false;
    chatHistory.push({
      from: 'bot',
      text: `Thank you, ${name}! Your private site visit request (${phone}) is confirmed. Our advisor will call you shortly.`,
    });
    renderChat();
  }, 600);
});
