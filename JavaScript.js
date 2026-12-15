// =====================================================================
// 1. MOBILE TOGGLE MENU (Runs safely on Home, Services, and Products)
// =====================================================================
document.addEventListener('DOMContentLoaded', () => {
  const menuBtn = document.getElementById('menuBtn');
  const navLinks = document.getElementById('navLinks');

  if (menuBtn && navLinks) {
    menuBtn.addEventListener('click', () => {
      navLinks.classList.toggle('open');
      const isOpen = navLinks.classList.contains('open');
      menuBtn.setAttribute('aria-expanded', String(isOpen));
    });

    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        menuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }
});

// =====================================================================
// 2. WHATSAPP CONFIGURATION (South Africa format: 27 + number without 0)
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

  const whatsappUrl = `https://wa.me{CLINIC_WHATSAPP_NUMBER}?text=${encodeURIComponent(formattedMessage)}`;
  window.open(whatsappUrl, '_blank');
}

// =====================================================================
// 3. PRODUCT CATALOGUE DATA (Matches your exact categories & filenames)
// =====================================================================
const products = [
  { id: 1, image: 'Images/Hip up and Butt Shakes.png', name: 'Weight Gain Shakes', category: 'Gain Weight', price: 200, description: 'Nutritional wellness shake formulated to support healthy weight gain and body curve enhancement.' },
  { id: 2, image: 'Images/1124 (2)(1).png', name: 'Lavender Massage Oil', category: 'oils', price: 200, description: 'Soothing botanical oil infused with calming lavender to relax tense muscles and nourish dry skin.' },
  { id: 3, image: 'Images/Acne treatment.png', name: 'Acne Treatment Cream', category: 'Acne Treatment', price: 210, description: 'Clarifying spot and blemish care formulated to unclog pores, calm redness, and help prevent breakouts.' },
  { id: 4, image: 'Images/Aloe Vera.png', name: 'Aloe Vera', category: 'Aloe Vera', price: 100, description: 'Cooling, ultra-hydrating aloe vera formula to calm irritated skin, lock in moisture, and support skin recovery.' },
  { id: 5, image: 'Images/Anua Serum.png', name: 'Anua Serum', category: 'Serums', price: 400, description: 'Soothing, lightweight facial serum formulated to calm sensitivity, hydrate deeply, and support a balanced glow.' },
  { id: 6, image: 'Images/CocoNut Charcoal.png', name: 'CocoNut Charcoal', category: 'Serums', price: 100, description: 'Purifying blend of activated charcoal and coconut to draw out impurities and excess oil without over-drying.' },
  { id: 7, image: 'Images/Collagen Face Mask.png', name: 'Collagen Face Mask', category: 'Skin Care', price: 50, description: 'Deep-conditioning sheet or cream mask enriched with collagen to plump skin and improve elasticity.' },
  { id: 9, image: 'Images/Hibisus Petals.png', name: 'Hibiscus Petals', category: 'Other', price: 80, description: 'Natural dried hibiscus petals rich in antioxidants for refreshing herbal infusions and wellness support.' },
  { id: 10, image: 'Images/Lightening Cream.png', name: 'Lightening Cream', category: 'Face', price: 350, description: 'Targeted moisturising cream formulated to help visibly fade dark spots and promote a more even skin tone.' },
  { id: 11, image: 'Images/Mini Sherebet Scrub.png', name: 'Mini Sherebet Scrub', category: 'Scrub', price: 50, description: 'Travel-sized exfoliating sherbet body scrub that buffs away dull skin for a soft, refreshed feel.' },
  { id: 12, image: 'Images/olives SherebetBody Scrub.png', name: 'Olives Sherebet Body Scrub', category: 'Scrub', price: 50, description: 'Gentle olive-infused body scrub that removes dead skin cells for a smooth, hydrated finish.' },
  { id: 13, image: 'Images/Orange Peeling Lotion.png', name: 'Orange Peeling Lotion', category: 'Other', price: 200, description: 'Citrus-infused exfoliating lotion designed to gently renew rough, uneven skin texture for a brighter appearance.' },
  { id: 14, image: 'Images/Pro-cera Shine.png', name: 'Pro-cera Shine', category: 'Other', price: 120, description: 'Nourishing shine and moisture enhancer designed to leave hair and skin looking sleek, healthy, and radiant.' },
  { id: 15, image: 'Images/Serum.png', name: 'Brightening Facial Serum', category: 'Serum', price: 200, description: 'Concentrated daily facial serum formulated to hydrate, smooth texture, and boost natural radiance.' },
  { id: 16, image: 'Images/Serum2.png', name: 'Hydrating Repair Serum', category: 'Serum', price: 150, description: 'Lightweight daily serum crafted to replenish moisture and support a healthy skin barrier.' },
  { id: 17, image: 'Images/Skin Whitening.png', name: 'Skin Whitening', category: 'Skin Care', price: 100, description: 'Daily tone-evening formula crafted to reduce the appearance of hyperpigmentation and support a clear complexion.' },
  { id: 18, image: 'Images/Spf 50 UVA.png', name: 'Spf 50 UVA', category: 'Skin Care', price: 100, description: 'Broad-spectrum daily UV protection with a non-greasy finish.' },
  { id: 19, image: 'Images/Turmeric.png', name: 'Turmeric', category: 'Skin Care', price: 100, description: 'Antioxidant-rich turmeric formula designed to calm blemishes, revive dull skin, and restore natural radiance.' },
  { id: 20, image: 'Images/Wild Crafted Raw sea Moss.png', name: 'Wild Crafted Raw sea Moss', category: 'Other', price: 80, description: 'Mineral-rich raw sea moss to support daily immunity, digestion, energy, and natural skin vitality.' },
  { id: 21, image: 'Images/Vitamin C Serum .png', name: 'Vitamin C Serum', category: 'Skin Care', price: 150, description: 'Antioxidant-packed Vitamin C serum to brighten dull skin, fade dark marks, and boost collagen glow.' },
  { id: 22, image: 'Images/Whitening Soap.png', name: 'Whitening Soap', category: 'Soap', price: 120, description: 'Gentle cleansing bar formulated to brighten uneven skin tone and leave skin fresh and smooth.' },
  { id: 23, image: 'Images/Ace Soap.png', name: 'Acne Soap', category: 'Soap', price: 120, description: 'Deep-cleansing bar designed to target excess oil, unclog pores, and help keep blemish-prone skin clear.' },
  { id: 24, image: 'Images/Soothing Anti-Acne Face Wash.png', name: 'Soothing Anti-Acne Face Wash', category: 'Face', price: 150, description: 'Gentle foaming facial cleanser formulated to calm breakouts and wash away impurities without stripping moisture.' }
];

// =====================================================================
// 4. SERVICES & PRICING OPTIONS (Matches services.html)
// =====================================================================
const clinicServices = [
  'Drips & IV Therapy: Vitamin Drip (R400)',
  'Drips & IV Therapy: IV Glow Glutathione Drip (R700)',
  'Drips & IV Therapy: Extra IV Glow Drip (R800)',
  'Drips & IV Therapy: Miracle Whitening Drip (R1 500)',
  'Drips & IV Therapy: 3 in 1 Whitening Drip (R1 100)',
  'Skincare Services: Deep Facial Cleansing (R300)',
  'Skincare Services: Microneedling (R500)',
  'Skincare Services: Algae Peel (R550)',
  'Skincare Services: BB Glow (R500)',
  'Other Services: Teeth Whitening (R500)',
  'Other Services: Skin Tag Removal (R500)',
  'Other Services: Lipo Injections (R600)',
  'Other Services: Body Contouring (R500)',
  'Other Services: Back Deep Cleansing (R300)',
  'Additional Services: Foot Exfoliation (R350)',
  'Additional Services: Cellulite Treatment (R250)',
  'Additional Services: Butt, Hip, Breast Lifting & Firming (R300)',
  'Additional Services: Wood Therapy (R500)'
];

// =====================================================================
// 5. RENDER PRODUCTS, FILTERS & ENQUIRY VALIDATION
// =====================================================================
const productGrid = document.getElementById('productGrid');
const enquirySelect = document.getElementById('enquiryType');
let activeCategory = 'All';

function populateEnquiryDropdown() {
  if (!enquirySelect) return;

  const productGroup = document.createElement('optgroup');
  productGroup.label = 'Skincare & Wellness Products';
  products.forEach(p => {
    const opt = document.createElement('option');
    opt.value = `Product: ${p.name} (R${p.price})`;
    opt.textContent = `${p.name} — R${p.price.toFixed(2)}`;
    productGroup.appendChild(opt);
  });
  enquirySelect.appendChild(productGroup);

  const serviceGroup = document.createElement('optgroup');
  serviceGroup.label = 'Clinic & Aesthetic Services';
  clinicServices.forEach(serviceLabel => {
    const opt = document.createElement('option');
    opt.value = serviceLabel;
    opt.textContent = serviceLabel;
    serviceGroup.appendChild(opt);
  });
  enquirySelect.appendChild(serviceGroup);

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
    // Matches exact category OR groups 'Serum' & 'Serums' together smoothly
    const matchesCat =
      activeCategory === 'All' || p.category.toLowerCase() === activeCategory.toLowerCase() ||
(activeCategory === 'Serums' && p.category.toLowerCase() === 'serum');
const matchesSearch = (p.name + ' ' + p.category + ' ' + p.description).toLowerCase().includes(searchTerm);
return matchesCat && matchesSearch;
});
if (!filtered.length) {
productGrid.innerHTML = 'No products match your search.';
return;
}
productGrid.innerHTML = filtered.map(p => <article class="card"> <div> ${p.image ?` : ''}
${p.category}
${p.name}
${p.description}
R${p.price.toFixed(2)}
<button type="button" class="btn btn-navy full-btn" onclick="selectProductForEnquiry('${p.name.replace(/'/g, "\'")}', ${p.price})">
Enquire About Product



`).join('');
}
function selectProductForEnquiry(productName, price) {
if (enquirySelect) {
enquirySelect.value = Product: ${productName} (R${price});
}
const messageBox = document.getElementById('helpMessage');
if (messageBox && !messageBox.value) {
messageBox.value = Hi Oris Clinic, I would like to enquire about availability and ordering for ${productName}.;
}
document.getElementById('enquiry-section')?.scrollIntoView({ behavior: 'smooth' });
document.getElementById('custName')?.focus();
}
// Category filter pills & search bar
document.getElementById('categoryPills')?.addEventListener('click', e => {
const pill = e.target.closest('.pill');
if (!pill) return;
activeCategory = pill.dataset.category;
document.querySelectorAll('.pill').forEach(btn => btn.classList.toggle('active', btn === pill));
renderProducts();
});
document.getElementById('searchInput')?.addEventListener('input', renderProducts);
// =====================================================================
// 6. EMAIL & PHONE NUMBER VALIDATION + WHATSAPP SUBMIT
// =====================================================================
const custPhoneInput = document.getElementById('custPhone');
if (custPhoneInput) {
// Automatically strip letters/symbols as the user types (allows digits and optional leading +)
custPhoneInput.addEventListener('input', function () {
this.value = this.value.replace(/(?!^+)[^\d]/g, '');
});
}
function showFormStatus(statusBox, text, isError = false) {
if (!statusBox) {
alert(text);
return;
}
statusBox.textContent = text;
statusBox.style.display = 'block';
if (isError) {
statusBox.style.background = '#fef2f2';
statusBox.style.color = '#991b1b';
statusBox.style.borderColor = '#fecaca';
} else {
statusBox.style.background = '#ecfdf5';
statusBox.style.color = '#065f46';
statusBox.style.borderColor = '#a7f3d0';
}
}
const enquiryForm = document.getElementById('enquiryForm');
if (enquiryForm) {
enquiryForm.addEventListener('submit', function (e) {
e.preventDefault();
const statusBox = document.getElementById('formStatus');
const name = document.getElementById('custName').value.trim();
const email = document.getElementById('custEmail').value.trim();
const phone = document.getElementById('custPhone').value.trim();
const enquiryType = document.getElementById('enquiryType').value;
const message = document.getElementById('helpMessage').value.trim();
// 1. Validate Name
if (name.length < 2) {
showFormStatus(statusBox, 'Please enter your full name.', true);
document.getElementById('custName').focus();
return;
}
// 2. Validate Email Format (e.g., name@domain.com)
const emailPattern = /^[^\s@]+@[^\s@]+.[^\s@]{2,}$/;
if (!emailPattern.test(email)) {
showFormStatus(statusBox, 'Please enter a valid email address (e.g., name@example.com).', true);
document.getElementById('custEmail').focus();
return;
}
// 3. Validate Phone Number Digits (South African 10-digit e.g. 0821234567 or +27821234567)
const digitsOnly = phone.replace(/\D/g, '');
const isValidLocalSA = /^0\d{9}$/.test(digitsOnly);       // 10 digits starting with 0
const isValidIntlSA = /^27\d{9}$/.test(digitsOnly);      // 11 digits starting with 27
if (!isValidLocalSA && !isValidIntlSA) {
showFormStatus(statusBox, 'Please enter a valid 10-digit phone number (e.g., 0673509533 or +27673509533).', true);
document.getElementById('custPhone').focus();
return;
}
// 4. All checks passed -> Open WhatsApp
openWhatsAppEnquiry({
name,
email,
phone,
enquiry_type: enquiryType,
message
});
showFormStatus(statusBox, 'Opening WhatsApp to send your enquiry to Oris Clinic...', false);
enquiryForm.reset();
});
}
// Initialize on page load
populateEnquiryDropdown();
renderProducts();
