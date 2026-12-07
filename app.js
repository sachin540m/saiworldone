const PRICING_ITEMS = [
  { category: 'commercial', type: 'Office Spaces', area: '1210 SqFt (Saleable)', price: '₹ 1.57 Cr ++' },
  { category: 'residential', type: '2 BHK', area: '1440 SqFt (Saleable)', price: '₹ 2.29 Cr ++' },
  { category: 'residential', type: '3 BHK', area: '1950 SqFt (Saleable)', price: '₹ 3.06 Cr ++' },
  { category: 'residential', type: '3 BHK', area: '2155 SqFt (Saleable)', price: '₹ 3.42 Cr ++' },
];

const AMENITIES_LIST = [
  { title: 'Infinity Swimming Pool', image: './public/assets/renders-opt/infinity-pool.webp' },
  { title: 'Lavish Clubhouse', image: './public/assets/renders-opt/clubhouse-evening.webp' },
  { title: 'Multipurpose Sports Turf', image: './public/assets/renders-opt/sports-turf.webp' },
  { title: 'Grand Designer Lobby', image: './public/assets/renders-opt/lobby.webp' },
  { title: 'Sunken Amphitheatre', image: './public/assets/renders-opt/amphitheatre.webp' },
  { title: 'Themed Podium Greens', image: './public/assets/renders-opt/landscape.webp' },
  { title: 'Children’s Play Area', image: './public/assets/renders-opt/play-area-night.webp' },
  { title: 'High-Street Retail', image: './public/assets/renders-opt/high-street.webp' },
];

// Hero Horizontal Auto-Slider with Bottom Indicator Dots
const heroTrack = document.getElementById('heroTrack');
const heroSlideImgs = document.querySelectorAll('#heroTrack .hero-bg');
const heroDotsWrap = document.getElementById('heroDots');
let heroSlideIdx = 0;
let heroSlideTimer = null;

function renderHeroSlide(idx) {
  heroSlideIdx = idx;
  if (heroTrack) {
    heroTrack.style.transform = `translateX(-${idx * 100}%)`;
  }
  heroDotsWrap.querySelectorAll('.hero-dot').forEach((dot, i) => dot.classList.toggle('active', i === idx));
}

if (heroSlideImgs.length > 0 && heroDotsWrap) {
  heroDotsWrap.innerHTML = Array.from(heroSlideImgs)
    .map((_, i) => `<button type="button" class="hero-dot ${i === 0 ? 'active' : ''}" aria-label="Slide ${i + 1}"></button>`)
    .join('');

  heroDotsWrap.querySelectorAll('.hero-dot').forEach((dot, i) => {
    dot.addEventListener('click', () => {
      renderHeroSlide(i);
      clearInterval(heroSlideTimer);
      heroSlideTimer = setInterval(() => renderHeroSlide((heroSlideIdx + 1) % heroSlideImgs.length), 3500);
    });
  });

  heroSlideTimer = setInterval(() => renderHeroSlide((heroSlideIdx + 1) % heroSlideImgs.length), 3500);
}

// Mobile Menu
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

// Modals
const enquiryModal = document.getElementById('enquiryModal');
const enquiryHeading = document.getElementById('enquiryHeading');
const enquiryForm = document.getElementById('enquiryForm');
const enquiryFormView = document.getElementById('enquiryFormView');
const enquirySuccessView = document.getElementById('enquirySuccessView');
const enquirySuccessText = document.getElementById('enquirySuccessText');
const privacyModal = document.getElementById('privacyModal');
const zoomModal = document.getElementById('zoomModal');
const zoomModalImg = document.getElementById('zoomModalImg');

let autoPopupCount = 0;
let hasSubmittedEnquiry = false;

function openModal(el) {
  el.classList.add('is-open');
  el.setAttribute('aria-hidden', 'false');
}

function closeModal(el) {
  el.classList.remove('is-open');
  el.setAttribute('aria-hidden', 'true');
}

function openEnquiry(topic) {
  enquiryHeading.textContent = topic || 'Enquire Now';
  enquiryFormView.classList.remove('hidden');
  enquirySuccessView.classList.add('hidden');
  openModal(enquiryModal);
}

document.querySelectorAll('[data-enquiry]').forEach((btn) => {
  btn.addEventListener('click', () => openEnquiry(btn.getAttribute('data-enquiry')));
});

document.getElementById('closeEnquiryBtn').addEventListener('click', () => closeModal(enquiryModal));
document.getElementById('doneEnquiryBtn').addEventListener('click', () => closeModal(enquiryModal));
enquiryModal.addEventListener('click', (e) => {
  if (e.target === enquiryModal) closeModal(enquiryModal);
});

// Controlled 2x Auto-Popup (10s & 45s)
function triggerAutoPopup() {
  if (autoPopupCount >= 2 || hasSubmittedEnquiry) return;
  if (
    enquiryModal.classList.contains('is-open') ||
    privacyModal.classList.contains('is-open') ||
    zoomModal.classList.contains('is-open') ||
    (videoModal && videoModal.classList.contains('is-open')) ||
    botDrawer.classList.contains('is-open')
  ) {
    return;
  }
  autoPopupCount += 1;
  openEnquiry('Get Floor Plans & Pricing');
}
setTimeout(triggerAutoPopup, 10000);
setTimeout(triggerAutoPopup, 45000);

function sendLeadToBackend(payload) {
  return fetch('./submit-lead.php', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ project: 'Sai World One, Nerul', ...payload }),
  })
    .then((res) => res.json().catch(() => ({ ok: res.ok })))
    .catch(() => ({ ok: false }));
}

// Cost Sheet Form (Footer Band)
document.getElementById('heroLeadForm').addEventListener('submit', (e) => {
  e.preventDefault();
  hasSubmittedEnquiry = true;
  const name = document.getElementById('heroName').value.trim();
  const phone = document.getElementById('heroPhone').value.trim();
  const interest = document.getElementById('heroConfig').value;
  sendLeadToBackend({ name, phone, interest, source: 'Cost Sheet Form' });
  e.target.classList.add('hidden');
  document.getElementById('heroFormSuccess').classList.remove('hidden');
});

// Popup Enquiry Form
enquiryForm.addEventListener('submit', (e) => {
  e.preventDefault();
  hasSubmittedEnquiry = true;
  const name = document.getElementById('enqName').value.trim();
  const phone = document.getElementById('enqPhone').value.trim();
  const interest = document.getElementById('enqInterest').value;
  const topic = enquiryHeading.textContent || 'Popup Enquiry';
  sendLeadToBackend({ name, phone, interest: `${interest} (${topic})`, source: 'Popup Modal' });
  enquirySuccessText.textContent = `Thank you, ${name}. Our Sai World One advisor will contact you shortly for ${interest}.`;
  enquiryFormView.classList.add('hidden');
  enquirySuccessView.classList.remove('hidden');
  enquiryForm.reset();
});

// Privacy Policy
document.getElementById('openPrivacyBtn').addEventListener('click', () => openModal(privacyModal));
document.getElementById('heroPrivacyBtn').addEventListener('click', () => openModal(privacyModal));
document.getElementById('inlinePrivacyBtn').addEventListener('click', () => {
  closeModal(enquiryModal);
  openModal(privacyModal);
});
document.getElementById('closePrivacyBtn').addEventListener('click', () => closeModal(privacyModal));
privacyModal.addEventListener('click', (e) => {
  if (e.target === privacyModal) closeModal(privacyModal);
});

// Pricing Matrix
const pricingRows = document.getElementById('pricingRows');
function renderPricing(cat) {
  const list = cat === 'all' ? PRICING_ITEMS : PRICING_ITEMS.filter((p) => p.category === cat);
  pricingRows.innerHTML = list
    .map(
      (item) => `
        <div class="pricing-row">
          <div class="price-type">${item.type}</div>
          <div class="price-area">${item.area}</div>
          <div class="price-val">${item.price}</div>
          <div class="price-action">
            <button type="button" class="btn-gold-sm" data-price-topic="Costing Details: ${item.type} (${item.area})">
              Complete Costing Details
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

// Floor Plan Lightbox
document.querySelectorAll('[data-zoom]').forEach((btn) => {
  btn.addEventListener('click', () => {
    zoomModalImg.src = btn.getAttribute('data-zoom');
    openModal(zoomModal);
  });
});
document.getElementById('closeZoomBtn').addEventListener('click', () => closeModal(zoomModal));
zoomModal.addEventListener('click', (e) => {
  if (e.target === zoomModal) closeModal(zoomModal);
});

// Location 5-Category Smooth Accordion
const LOCATION_CATEGORIES = [
  {
    title: 'Connectivity',
    items: [
      ['Sion-Panvel Highway', '1 Min'],
      ['Thane-Belapur Road', '1 Min'],
      ['Kharghar Turbhe Link Road', '2 Mins'],
      ['Juinagar Railway Station', '2 Mins'],
      ['Vashi Bridge', '5 Mins'],
      ['Navi Mumbai International Airport', '15 Mins'],
      ['Atal Setu (MTHL)', '20 Mins'],
      ['Eastern Freeway', '20 Mins'],
    ],
  },
  {
    title: 'Leisure & Entertainment',
    items: [
      ['D. Y. Patil Stadium', '2 Mins'],
      ['Flamingo Lake', '5 Mins'],
      ['Inorbit Mall', '7 Mins'],
      ['IKEA', '8 Mins'],
      ['Nexus Seawoods Mall', '10 Mins'],
      ['Wonders Park', '10 Mins'],
      ['Mini Seashore Ground', '12 Mins'],
      ['Central Park & Golf Course', '16 Mins'],
    ],
  },
  {
    title: 'Healthcare',
    items: [
      ['D. Y. Patil Hospital', '5 Mins'],
      ['Apollo Hospital', '8 Mins'],
      ['MGM New Bombay Hospital', '12 Mins'],
      ['Fortis Hospital, Vashi', '16 Mins'],
      ['Reliance Hospital', '20 Mins'],
    ],
  },
  {
    title: '5-Star Hospitality',
    items: [
      ['Le Meridien', '2 Mins'],
      ['Courtyard By Marriott', '2 Mins'],
      ['Taj Vivanta', '4 Mins'],
      ['Navi Mumbai Marriott Hotel', '4 Mins'],
    ],
  },
  {
    title: 'Schools & Colleges',
    items: [
      ['S.I.E.S. College', '5 Mins'],
      ['D. Y. Patil University', '5 Mins'],
      ['Apeejay School', '7 Mins'],
      ['Ryan International School', '7 Mins'],
      ['Western College', '10 Mins'],
    ],
  },
];

const locAccordion = document.getElementById('locAccordion');
if (locAccordion) {
  locAccordion.innerHTML = LOCATION_CATEGORIES.map(
    (cat, idx) => `
      <div class="loc-acc-item ${idx === 0 ? 'is-open' : ''}">
        <button type="button" class="loc-acc-btn" aria-expanded="${idx === 0}">
          <span>${cat.title}</span>
          <svg class="loc-acc-chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polyline points="6 9 12 15 18 9"/></svg>
        </button>
        <div class="loc-acc-panel">
          <div class="loc-acc-inner">
            <div class="loc-acc-list">
              ${cat.items.map(([place, time]) => `<div class="loc-acc-row"><span>${place}</span><strong>${time}</strong></div>`).join('')}
            </div>
          </div>
        </div>
      </div>
    `
  ).join('');

  locAccordion.querySelectorAll('.loc-acc-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.loc-acc-item');
      const willOpen = !item.classList.contains('is-open');
      locAccordion.querySelectorAll('.loc-acc-item.is-open').forEach((openItem) => {
        openItem.classList.remove('is-open');
        openItem.querySelector('.loc-acc-btn')?.setAttribute('aria-expanded', 'false');
      });
      if (willOpen) {
        item.classList.add('is-open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });
}

// Smooth FAQ Accordion
document.querySelectorAll('.faq-q').forEach((btn) => {
  btn.addEventListener('click', () => {
    const item = btn.closest('.faq-item');
    const willOpen = !item.classList.contains('is-open');
    document.querySelectorAll('.faq-item.is-open').forEach((openItem) => {
      openItem.classList.remove('is-open');
      openItem.querySelector('.faq-q')?.setAttribute('aria-expanded', 'false');
    });
    if (willOpen) {
      item.classList.add('is-open');
      btn.setAttribute('aria-expanded', 'true');
    }
  });
});

// Full-Window Video Lightbox (Plays Only When User Clicks Play — Uncropped on Mobile & Desktop)
const videoModal = document.getElementById('videoModal');
const projectVideo = document.getElementById('projectVideo');
const videoPlayOverlay = document.getElementById('videoPlayOverlay');
const closeVideoBtn = document.getElementById('closeVideoBtn');

function closeProjectVideo() {
  if (!videoModal || !projectVideo) return;
  projectVideo.pause();
  closeModal(videoModal);
}

if (videoPlayOverlay && videoModal && projectVideo) {
  videoPlayOverlay.addEventListener('click', () => {
    openModal(videoModal);
    projectVideo.currentTime = 0;
    projectVideo.play().catch(() => {});
  });
  closeVideoBtn.addEventListener('click', closeProjectVideo);
  videoModal.addEventListener('click', (e) => {
    if (e.target === videoModal) closeProjectVideo();
  });
}

// Simple Amenities Photo Grid
document.getElementById('amenitiesGrid').innerHTML = AMENITIES_LIST.map(
  (a) => `
    <div class="amenity-card">
      <img src="${a.image}" alt="${a.title}" loading="lazy" />
      <p class="amenity-card-title">${a.title}</p>
    </div>
  `
).join('');

// Conversational Step-by-Step Riya Chatbot (Answer -> Name -> Mobile Number)
const floatingDock = document.getElementById('floatingDock');
const botTrigger = document.getElementById('botTrigger');
const botDrawer = document.getElementById('botDrawer');
const botCloseBtn = document.getElementById('botCloseBtn');
const botMessages = document.getElementById('botMessages');
const botForm = document.getElementById('botForm');
const botInput = document.getElementById('botInput');

const chatHistory = [{ from: 'bot', text: 'Hi! I am Riya. Select an option or ask anything about Sai World One, Nerul.' }];
let isBotTyping = false;
let chatStep = 'idle'; // 'idle' | 'ask_name' | 'ask_phone' | 'done'
let leadName = '';
let lastChatTopic = 'Chatbot Enquiry';

function getAnswerForQuery(query) {
  const q = query.toLowerCase();
  if (q.includes('visit') || q.includes('book') || q.includes('call') || q.includes('brochure')) {
    return 'I would love to arrange a private site visit for you at Sai World One, Nerul!';
  }
  if (q.includes('2') || q.includes('3') || q.includes('bhk') || q.includes('price')) {
    return '2 BHK (1440 SqFt Saleable) starts at ₹ 2.29 Cr ++, 3 BHK (1950–2155 SqFt Saleable) starts at ₹ 3.06 Cr ++, & Offices (1210 SqFt) start at ₹ 1.57 Cr ++.';
  }
  if (q.includes('location') || q.includes('airport')) {
    return 'Opposite D.Y. Patil Stadium, Nerul East — 5 mins from Nerul Station & 15 mins from Navi Mumbai Airport.';
  }
  if (q.includes('amenit')) {
    return 'Includes Infinity Pool, Lavish Clubhouse, Sports Turf, Sunken Amphitheatre, Designer Lobby & High-Street Retail.';
  }
  return 'Sai World One offers luxury 2 & 3 BHK residences & office spaces right opposite D.Y. Patil Stadium, Nerul.';
}

function renderChat() {
  const msgs = chatHistory
    .map((m) => `<div class="bot-msg-row ${m.from}"><div class="bot-bubble">${m.text}</div></div>`)
    .join('');
  const typing = isBotTyping
    ? `<div class="bot-msg-row bot"><div class="typing-bubble"><span class="typing-dot"></span><span class="typing-dot"></span><span class="typing-dot"></span></div></div>`
    : '';
  botMessages.innerHTML = msgs + typing;
  botMessages.scrollTop = botMessages.scrollHeight;
}

function pushBotReply(lines, nextStep, placeholder) {
  isBotTyping = true;
  renderChat();
  setTimeout(() => {
    isBotTyping = false;
    lines.forEach((line) => chatHistory.push({ from: 'bot', text: line }));
    if (nextStep) chatStep = nextStep;
    if (placeholder) botInput.placeholder = placeholder;
    renderChat();
    botInput.focus();
  }, 550);
}

function handleUserInput(text, isChip = false) {
  const trimmed = text.trim();
  if (!trimmed || isBotTyping) return;

  chatHistory.push({ from: 'user', text: trimmed });

  // If user clicked a quick chip, give answer + immediately ask Name (if not yet collected)
  if (isChip || chatStep === 'idle' || chatStep === 'done') {
    lastChatTopic = trimmed;
    const answer = getAnswerForQuery(trimmed);
    if (chatStep === 'done' || hasSubmittedEnquiry) {
      pushBotReply([answer], 'done', 'Ask Riya...');
    } else {
      pushBotReply([answer, 'May I know your good name?'], 'ask_name', 'Type your name...');
    }
    return;
  }

  // Step 1: Collect Name -> immediately ask Phone Number
  if (chatStep === 'ask_name') {
    leadName = trimmed;
    pushBotReply(
      [`Nice to meet you, ${leadName}! Please share your mobile number.`],
      'ask_phone',
      'Enter mobile number...'
    );
    return;
  }

  // Step 2: Collect Phone Number -> Confirm & Done
  if (chatStep === 'ask_phone') {
    const digits = trimmed.replace(/\D/g, '');
    if (digits.length < 8) {
      pushBotReply(['Please enter a valid 10-digit mobile number.'], 'ask_phone', 'Enter mobile number...');
      return;
    }
    hasSubmittedEnquiry = true;
    sendLeadToBackend({
      name: leadName,
      phone: trimmed,
      interest: lastChatTopic,
      source: 'Riya Chatbot',
    });
    pushBotReply(
      [`Thank you, ${leadName}! We have noted ${trimmed}. Our advisor will call you shortly.`],
      'done',
      'Ask Riya...'
    );
  }
}

function playChatChime() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    const now = ctx.currentTime;
    const playNote = (freq, start, dur) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, start);
      gain.gain.setValueAtTime(0.001, start);
      gain.gain.exponentialRampToValueAtTime(0.08, start + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, start + dur);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + dur);
    };
    playNote(880, now, 0.14);
    playNote(1174.66, now + 0.1, 0.22);
  } catch (_) {}
}

function openChatbot(withSound = true) {
  floatingDock.classList.add('is-hidden');
  botDrawer.classList.add('is-open');
  botDrawer.setAttribute('aria-hidden', 'false');
  renderChat();
  if (withSound) playChatChime();
}

botTrigger.addEventListener('click', () => openChatbot(true));

// Auto-open chatbot smoothly after 3 seconds on desktop only (keeps mobile hero unobstructed)
setTimeout(() => {
  if (window.innerWidth < 768) return;
  const anyModalOpen =
    enquiryModal.classList.contains('is-open') ||
    privacyModal.classList.contains('is-open') ||
    zoomModal.classList.contains('is-open') ||
    botDrawer.classList.contains('is-open');
  if (!anyModalOpen) {
    openChatbot(true);
  }
}, 3000);

botCloseBtn.addEventListener('click', () => {
  botDrawer.classList.remove('is-open');
  botDrawer.setAttribute('aria-hidden', 'true');
  floatingDock.classList.remove('is-hidden');
});

document.querySelectorAll('.chip-btn').forEach((btn) => {
  btn.addEventListener('click', () => handleUserInput(btn.getAttribute('data-chip'), true));
});

botForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const val = botInput.value;
  botInput.value = '';
  handleUserInput(val, false);
});
