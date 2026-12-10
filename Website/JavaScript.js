// =====================================================================
// WHATSAPP CONFIGURATION (South Africa format: 27 + number without 0)
// =====================================================================
const CLINIC_WHATSAPP_NUMBER = '27673509533';

function openWhatsAppEnquiry({ name, email, phone, enquiry_type, message }) {
  const formattedMessage =
`Hello Oris Clinic and Aesthetics, I would like to submit an enquiry:

*Name:* ${name}
*Email:* ${email}
*Phone:* ${phone}
*Enquiry:* ${enquiry_type}
*Details:* ${message}`;

  const whatsappUrl = `https://wa.me/${CLINIC_WHATSAPP_NUMBER}?text=${encodeURIComponent(formattedMessage)}`;
  window.open(whatsappUrl, '_blank');
}

// =====================================================================
// PRODUCT CATALOGUE DATA
// =====================================================================
const products = [
  { id: 1, image: 'Images/Hip up and Butt Shakes.png', name: 'Weight Gain Shakes', category: 'Gain Weight', price: 200, description: 'A gentle everyday cleanser for a balanced, clean skin barrier.' },
  { id: 2, image: 'Images/1124 (2)(1).png', name: 'Lavender Massage Oil', category: 'Cleansers', price: 200, description: ' Soothing botanical oil infused with calming lavender to relax tense muscles and nourish dry skin.' },
  { id: 3, image: 'Images/Acne treatment.png', name: 'Acne Treatment Cream', category: 'Acne Treatment', price: 210, description: ' Clarifying spot and blemish care formulated to unclog pores, calm redness, and help prevent breakouts.' },
  { id: 4, image: 'Images/Aloe Vera.png', name: 'Aloe Vera ', category: 'Aloe Vera', price: 100, description: ' Cooling, ultra-hydrating aloe vera formula to calm irritated skin, lock in moisture, and support skin recovery.' },
  { id: 5, image: 'Images/Anua Serum.png', name: 'Anua Serum', category: 'Serums', price: 400, description: 'Antioxidant serum formulated to support an even, radiant tone.' },
  { id: 6, image: 'Images/CocoNut Charcoal.png', name: 'CocoNut Charcoal', category: 'Serums', price: 100, description: '  Purifying blend of activated charcoal and coconut to draw out impurities and excess oil without over-drying.' },
  { id: 7, image: 'Images/Collagen Face Mask.png', name: 'Collagen Face Mask', category: 'Sun Care', price: 50, description: ' Deep-conditioning sheet or cream mask enriched with collagen to plump skin and improve elasticity.' },
  { id: 9, image: 'Images/Hibisus Petals.png', name: 'Hibiscus Petals', category: 'Sun Care', price: 80, description: 'Broad-spectrum daily UV protection with a non-greasy finish.' },
  { id: 10, image: 'Images/Lightening Cream.png', name: 'Lightening Cream', category: 'Sun Care', price: 350, description: 'Targeted moisturising cream formulated to help visibly fade dark spots and promote a more even skin tone.' },
  { id:11, image: 'Images/Mini Sherebet Scrub.png', name: 'Mini Sherebet Scrub', category: 'Sun Care', price: 50, description: 'Broad-spectrum daily UV protection with a non-greasy finish.' },
  { id: 12, image: 'Images/olives SherebetBody Scrub.png', name: 'Olives Sherebet Body Scrub', category: 'Sun Care', price: 50, description: 'Gentle olive-infused body and face scrub that buffs away dead skin cells for a smooth, hydrated finish.' },
  { id: 13, image: 'Images/Orange Peeling Lotion.png', name: 'Orange Peeling Lotion', category: 'Sun Care', price: 200, description: 'Citrus-infused exfoliating lotion designed to gently renew rough, uneven skin texture for a brighter appearance.' },
  { id: 14, image: 'Images/Pro-cera Shine.png', name: 'Pro-cera Shine', category: 'Sun Care', price: 120, description: 'Broad-spectrum daily UV protection with a non-greasy finish.' },
  { id: 15, image: 'Images/Serum.png', name: 'Serum', category: 'Sun Care', price: 200, description: 'Broad-spectrum daily UV protection with a non-greasy finish.' },
  { id: 16, image: 'Images/Serum2.png', name: 'Serum', category: 'Sun Care', price: 150, description: 'Broad-spectrum daily UV protection with a non-greasy finish.' },
  { id: 17, image: 'Images/Skin Whitening.png', name: 'Skin Whitening', category: 'Sun Care', price: 100, description: ' Daily tone-evening formula crafted to reduce the appearance of hyperpigmentation and support a clear complexion.' },
  { id: 18, image: 'Images/Spf 50 UVA.png', name: 'Spf 50 UVA', category: 'Sun Care', price: 100, description: 'Broad-spectrum daily UV protection with a non-greasy finish.' },
  { id: 19, image: 'Images/Turmeric.png', name: 'Turmeric', category: 'Sun Care', price: 100, description: 'Antioxidant-rich turmeric formula designed to calm blemishes, revive dull skin, and restore natural radiance.' },
  { id: 20, image: 'Images/Wild Crafted Raw sea Moss.png', name: 'Wild Crafted Raw sea Moss', category: 'Sun Care', price: 80, description: 'Broad-spectrum daily UV protection with a non-greasy finish.' },
  { id: 21, image: 'Images/Vitamin C Serum .png', name: 'Vitamin C Serum', category: 'Sun Care', price: 150, description: 'Broad-spectrum daily UV protection with a non-greasy finish.' },
  { id: 22, image: 'Images/Whitening Soap.png', name: 'Whitening Soap', category: 'Sun Care', price: 120, description: 'Broad-spectrum daily UV protection with a non-greasy finish.' },
  { id: 23, image: 'Images/Ace Soap.png', name: 'Acne Soap', category: 'Sun Care', price: 120, description: 'Broad-spectrum daily UV protection with a non-greasy finish.' },
  { id: 24, image: 'Images/Soothing Anti-Acne Face Wash.png', name: 'Soothing Anti-Acne Face Wash', category: 'Sun Care', price: 150, description: 'Broad-spectrum daily UV protection with a non-greasy finish.' },

];
// Mobile Menu Toggle
const menuBtn = document.getElementById('menuBtn');
const navLinks = document.getElementById('navLinks');
if (menuBtn && navLinks) {
  menuBtn.addEventListener('click', () => navLinks.classList.toggle('open'));
}

// Render Products & Populate Enquiry Dropdown (runs on products.html)
const productGrid = document.getElementById('productGrid');
const enquirySelect = document.getElementById('enquiryType');
let activeCategory = 'All';

function populateEnquiryDropdown() {
  if (!enquirySelect) return;

  products.forEach(p => {
    const opt = document.createElement('option');
    opt.value = `Product: ${p.name} (R${p.price})`;
    opt.textContent = `Product: ${p.name} — R${p.price.toFixed(2)}`;
    enquirySelect.appendChild(opt);
  });

  const extraOptions = [
    'Service: General Clinic Consultation',
    'Service: Facial and Skin Rejuvenation',
    'Service: Aesthetic Injectables',
    'Service: IV Wellness Drips'
  ];
  extraOptions.forEach(label => {
    const opt = document.createElement('option');
    opt.value = label;
    opt.textContent = label;
    enquirySelect.appendChild(opt);
  });

  // Auto-select if user clicked "Enquire About Service" from services.html
  const urlParams = new URLSearchParams(window.location.search);
  const preselect = urlParams.get('enquiry');
  if (preselect) {
    const match = Array.from(enquirySelect.options).find(o =>
      o.value.toLowerCase().includes(preselect.toLowerCase())
    );
    if (match) enquirySelect.value = match.value;
  }
}

function renderProducts() {
  if (!productGrid) return;
  const searchTerm = (document.getElementById('searchInput')?.value || '').toLowerCase();

  const filtered = products.filter(p => {
    const matchesCat = activeCategory === 'All' || p.category === activeCategory;
    const matchesSearch = (p.name + ' ' + p.description).toLowerCase().includes(searchTerm);
    return matchesCat && matchesSearch;
  });

  productGrid.innerHTML = filtered.map(p => `
    <article class="card">
      <div>
        ${p.image ? `<img src="${p.image}" alt="${p.name}" class="product-img" onerror="this.style.display='none'">` : ''}
        <div class="product-tag">${p.category}</div>
        <h3>${p.name}</h3>
        <p>${p.description}</p>
      </div>
      <div>
        <div class="product-price">R${p.price.toFixed(2)}</div>
        <button type="button" class="btn btn-navy full-btn" onclick="selectProductForEnquiry('${p.name}', ${p.price})">
          Enquire About Product
        </button>
      </div>
    </article>
  `).join('');
}

// Pre-fill enquiry form and scroll smoothly when clicking a product button
function selectProductForEnquiry(productName, price) {
  if (enquirySelect) {
    enquirySelect.value = `Product: ${productName} (R${price})`;
  }
  const messageBox = document.getElementById('helpMessage');
  if (messageBox && !messageBox.value) {
    messageBox.value = `Hi Oris Clinic, I would like to enquire about availability and ordering for ${productName}.`;
  }
  document.getElementById('enquiry-section')?.scrollIntoView({ behavior: 'smooth' });
  document.getElementById('custName')?.focus();
}

// Category filter buttons & search input
document.getElementById('categoryPills')?.addEventListener('click', e => {
  const pill = e.target.closest('.pill');
  if (!pill) return;
  activeCategory = pill.dataset.category;
  document.querySelectorAll('.pill').forEach(btn => btn.classList.toggle('active', btn === pill));
  renderProducts();
});
document.getElementById('searchInput')?.addEventListener('input', renderProducts);

// Handle Enquiry Form Submission -> Redirects to WhatsApp
const enquiryForm = document.getElementById('enquiryForm');
if (enquiryForm) {
  enquiryForm.addEventListener('submit', function (e) {
    e.preventDefault();
    const statusBox = document.getElementById('formStatus');

    const payload = {
      name: document.getElementById('custName').value.trim(),
      email: document.getElementById('custEmail').value.trim(),
      phone: document.getElementById('custPhone').value.trim(),
      enquiry_type: document.getElementById('enquiryType').value,
      message: document.getElementById('helpMessage').value.trim()
    };

    openWhatsAppEnquiry(payload);

    if (statusBox) {
      statusBox.textContent = 'Opening WhatsApp to send your enquiry to Oris Clinic...';
      statusBox.className = 'status-box';
      statusBox.style.display = 'block';
    }
    enquiryForm.reset();
  });
}

// Initialize on load
populateEnquiryDropdown();
renderProducts();
