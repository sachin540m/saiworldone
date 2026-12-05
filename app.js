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
    botDrawer.classList.contains('is-open')
  ) {
    return;
  }
  autoPopupCount += 1;
  openEnquiry('Get Floor Plans & Pricing');
}
setTimeout(triggerAutoPopup, 10000);
setTimeout(triggerAutoPopup, 45000);

// Hero Lead Form
document.getElementById('heroLeadForm').addEventListener('submit', (e) => {
  e.preventDefault();
  hasSubmittedEnquiry = true;
  e.target.classList.add('hidden');
  document.getElementById('heroFormSuccess').classList.remove('hidden');
});

// Popup Enquiry Form
enquiryForm.addEventListener('submit', (e) => {
  e.preventDefault();
  hasSubmittedEnquiry = true;
  const name = document.getElementById('enqName').value.trim();
  const interest = document.getElementById('enqInterest').value;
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
            <button type="button" class="btn-gold-sm" data-price-topic="Price Breakup: ${item.type} (${item.area})">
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

// Simple Amenities Photo Grid
document.getElementById('amenitiesGrid').innerHTML = AMENITIES_LIST.map(
  (a) => `
    <div class="amenity-card">
      <img src="${a.image}" alt="${a.title}" loading="lazy" />
      <p class="amenity-card-title">${a.title}</p>
    </div>
  `
).join('');

// Minimalist Riya Chatbot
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

const chatHistory = [{ from: 'bot', text: 'Hi! I am Riya. How can I help you with Sai World One, Nerul?' }];
let isBotTyping = false;

function getBotReply(query) {
  const q = query.toLowerCase();
  if (q.includes('visit') || q.includes('book') || q.includes('call') || q.includes('brochure')) {
    return {
      text: 'Sure! Please enter your Name and Mobile Number below to book your site visit.',
      askDetails: true,
    };
  }
  if (q.includes('2') || q.includes('3') || q.includes('bhk') || q.includes('price')) {
    return { text: '2 BHK starts at ₹ 2.29 Cr* & 3 BHK starts at ₹ 3.06 Cr*. Tap "Book Site Visit" for full cost sheet!' };
  }
  if (q.includes('location') || q.includes('airport')) {
    return { text: 'Opposite D.Y. Patil Stadium, Nerul East — 5 mins from Nerul Stn & 15 mins from Navi Mumbai Airport.' };
  }
  if (q.includes('amenit')) {
    return { text: 'Infinity Pool, Clubhouse, Sports Turf, Amphitheatre, Designer Lobby & High-Street Retail.' };
  }
  return { text: 'Ask about 2 & 3 BHK prices, location, amenities, or tap "Book Site Visit"!' };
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
  }, 600);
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
  hasSubmittedEnquiry = true;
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
    chatHistory.push({ from: 'bot', text: `Thank you, ${name}! Our advisor will call ${phone} shortly.` });
    renderChat();
  }, 550);
});
