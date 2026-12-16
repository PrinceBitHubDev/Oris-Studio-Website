const WHATSAPP_NUM = '+27 67 350 9533';

const products = [
  ['Hip up and Butt Shakes.png', 'Weight Gain Shakes', 'Gain Weight', 200, 'Nutritional wellness shake to support healthy weight gain and body curve enhancement.'],
  ['1124 (2)(1).png', 'Lavender Massage Oil', 'oils', 200, 'Soothing botanical oil infused with calming lavender to relax muscles and nourish dry skin.'],
  ['Acne treatment.png', 'Acne Treatment Cream', 'Acne Treatment', 210, 'Clarifying spot and blemish care to unclog pores, calm redness, and prevent breakouts.'],
  ['Aloe Vera.png', 'Aloe Vera', 'Aloe Vera', 100, 'Cooling, ultra-hydrating aloe vera formula to calm irritated skin and lock in moisture.'],
  ['Anua Serum.png', 'Anua Serum', 'Serums', 400, 'Soothing, lightweight facial serum formulated to calm sensitivity and hydrate deeply.'],
  ['CocoNut Charcoal.png', 'CocoNut Charcoal', 'Serums', 100, 'Purifying activated charcoal and coconut blend to draw out impurities and excess oil.'],
  ['Collagen Face Mask.png', 'Collagen Face Mask', 'Skin Care', 50, 'Deep-conditioning sheet mask enriched with collagen to plump skin and improve elasticity.'],
  ['Hibisus Petals.png', 'Hibiscus Petals', 'Other', 80, 'Natural dried hibiscus petals rich in antioxidants for refreshing herbal infusions.'],
  ['Lightening Cream.png', 'Lightening Cream', 'Face', 350, 'Targeted moisturising cream formulated to visibly fade dark spots and even skin tone.'],
  ['Mini Sherebet Scrub.png', 'Mini Sherbet Scrub', 'Scrub', 50, 'Travel-sized exfoliating sherbet body scrub that buffs away dull skin.'],
  ['olives SherebetBody Scrub.png', 'Olives Sherbet Body Scrub', 'Scrub', 50, 'Gentle olive-infused body scrub that removes dead skin cells for a smooth finish.'],
  ['Orange Peeling Lotion.png', 'Orange Peeling Lotion', 'Other', 200, 'Citrus-infused exfoliating lotion designed to gently renew rough, uneven skin texture.'],
  ['Pro-cera Shine.png', 'Pro-cera Shine', 'Other', 120, 'Nourishing shine and moisture enhancer for sleek, healthy, radiant hair and skin.'],
  ['Serum.png', 'Serum', 'Serum', 200, 'Concentrated daily facial serum formulated to hydrate and boost natural radiance.'],
  ['Serum2.png', 'Serum', 'Serum', 150, 'Lightweight daily serum crafted to replenish moisture and support a healthy skin barrier.'],
  ['Skin Whitening.png', 'Skin Whitening', 'Skin Care', 100, 'Daily tone-evening formula crafted to reduce hyperpigmentation for a clear complexion.'],
  ['Spf 50 UVA.png', 'Spf 50 UVA', 'Skin Care', 100, 'Broad-spectrum daily UV protection with a lightweight, non-greasy finish.'],
  ['Turmeric.png', 'Turmeric', 'Skin Care', 100, 'Antioxidant-rich turmeric formula designed to calm blemishes and revive dull skin.'],
  ['Wild Crafted Raw sea Moss.png', 'Wild Crafted Raw sea Moss', 'Other', 80, 'Mineral-rich raw sea moss to support daily immunity, energy, and skin vitality.'],
  ['Vitamin C Serum .png', 'Vitamin C Serum', 'Skin Care', 150, 'Antioxidant-packed Vitamin C serum to brighten dull skin and fade dark marks.'],
  ['Whitening Soap.png', 'Whitening Soap', 'Soap', 120, 'Gentle cleansing bar formulated to brighten uneven skin tone and leave skin smooth.'],
  ['Ace Soap.png', 'Acne Soap', 'Soap', 120, 'Deep-cleansing bar designed to target excess oil, unclog pores, and keep skin clear.'],
  ['Soothing Anti-Acne Face Wash.png', 'Soothing Anti-Acne Face Wash', 'Face', 150, 'Gentle foaming facial cleanser to calm breakouts without stripping moisture.']
].map(function (item) {
  return { image: 'Images/' + item[0], name: item[1], category: item[2], price: item[3], desc: item[4] };
});

const services = [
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

document.addEventListener('DOMContentLoaded', function () {
  var $ = function (id) { return document.getElementById(id); };
  var activeCategory = 'All';

  // 1. Mobile Menu Toggle (Works on Home, Services & Products)
  var menuBtn = $('menuBtn');
  var navLinks = $('navLinks');
  if (menuBtn && navLinks) {
    menuBtn.addEventListener('click', function () {
      navLinks.classList.toggle('open');
    });
    navLinks.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        navLinks.classList.remove('open');
      });
    });
  }

  // 2. Populate Enquiry Dropdown
  var selectEl = $('enquiryType');
  if (selectEl) {
    products.forEach(function (p) {
      selectEl.add(new Option('Product: ' + p.name + ' — R' + p.price.toFixed(2), 'Product: ' + p.name + ' (R' + p.price + ')'));
    });
    services.forEach(function (s) {
      selectEl.add(new Option(s, s));
    });
    var q = new URLSearchParams(window.location.search).get('enquiry');
    if (q) {
      var match = Array.from(selectEl.options).find(function (o) {
        return o.value.toLowerCase().indexOf(q.toLowerCase()) !== -1;
      });
      if (match) selectEl.value = match.value;
    }
  }

  // 3. Select Product & Render Grid
  function selectProduct(name, price) {
    if (selectEl) selectEl.value = 'Product: ' + name + ' (R' + price + ')';
    var helpBox = $('helpMessage');
    if (helpBox && !helpBox.value) {
      helpBox.value = 'Hi Oris Clinic, I would like to enquire about availability and ordering for ' + name + '.';
    }
    var section = $('enquiry-section');
    if (section) section.scrollIntoView({ behavior: 'smooth' });
    var nameBox = $('custName');
    if (nameBox) nameBox.focus();
  }

  function renderProducts() {
    var grid = $('productGrid');
    if (!grid) return;
    var searchEl = $('searchInput');
    var term = (searchEl ? searchEl.value : '').toLowerCase();

    var list = products.filter(function (p) {
      var matchesCat =
        activeCategory === 'All' ||
        p.category.toLowerCase() === activeCategory.toLowerCase() ||
        (activeCategory === 'Serums' && p.category.toLowerCase() === 'serum');
      var matchesSearch = (p.name + ' ' + p.category + ' ' + p.desc).toLowerCase().indexOf(term) !== -1;
      return matchesCat && matchesSearch;
    });

    grid.innerHTML = '';
    list.forEach(function (p) {
      var card = document.createElement('article');
      card.className = 'card';

      var top = document.createElement('div');
      var img = document.createElement('img');
      img.src = p.image;
      img.alt = p.name;
      img.className = 'product-img';
      img.onerror = function () { this.style.display = 'none'; };
      top.appendChild(img);

      var tag = document.createElement('div');
      tag.className = 'product-tag';
      tag.textContent = p.category;
      top.appendChild(tag);

      var title = document.createElement('h3');
      title.textContent = p.name;
      top.appendChild(title);

      var desc = document.createElement('p');
      desc.textContent = p.desc;
      top.appendChild(desc);

      var bottom = document.createElement('div');
      var priceEl = document.createElement('div');
      priceEl.className = 'product-price';
      priceEl.textContent = 'R' + p.price.toFixed(2);
      bottom.appendChild(priceEl);

      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'btn btn-navy full-btn';
      btn.textContent = 'Enquire About Product';
      btn.addEventListener('click', function () { selectProduct(p.name, p.price); });
      bottom.appendChild(btn);

      card.appendChild(top);
      card.appendChild(bottom);
      grid.appendChild(card);
    });
  }

  var pills = $('categoryPills');
  if (pills) {
    pills.addEventListener('click', function (e) {
      var pill = e.target.closest('.pill');
      if (!pill) return;
      activeCategory = pill.dataset.category;
      document.querySelectorAll('.pill').forEach(function (b) {
        b.classList.toggle('active', b === pill);
      });
      renderProducts();
    });
  }

  var searchInput = $('searchInput');
  if (searchInput) {
    searchInput.addEventListener('input', renderProducts);
  }

  // 4. Validation & WhatsApp Submit (Fixed wa.me/ URL)
  var phoneInput = $('custPhone');
  if (phoneInput) {
    phoneInput.addEventListener('input', function (e) {
      e.target.value = e.target.value.replace(/(?!^\+)[^\d]/g, '');
    });
  }

  var form = $('enquiryForm');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var box = $('formStatus');
      var name = $('custName').value.trim();
      var email = $('custEmail').value.trim();
      var phone = $('custPhone').value.trim();
      var type = selectEl ? selectEl.value : '';
      var msg = $('helpMessage').value.trim();

      var setStatus = function (txt, err) {
        if (!box) { alert(txt); return; }
        box.textContent = txt;
        box.style.display = 'block';
        box.style.background = err ? '#fef2f2' : '#ecfdf5';
        box.style.color = err ? '#991b1b' : '#065f46';
        box.style.borderColor = err ? '#fecaca' : '#a7f3d0';
      };

      if (name.length < 2) return setStatus('Please enter your full name.', true);
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return setStatus('Please enter a valid email address.', true);
Use code with caution.
if (!/^(0|27)\d{9}$/.test(phone.replace(/\D/g, ''))) return setStatus('Please enter a valid 10-digit phone number (e.g. 0673509533).', true);
var text = 'Hello Oris Clinic and Aesthetics, I would like to submit an enquiry:\n\n' +
'Name: ' + name + '\n' +
'Email: ' + email + '\n' +
'Phone: ' + phone + '\n' +
'Enquiry: ' + type + '\n' +
'Details: ' + msg;
var whatsappUrl = 'wa.me' + WHATSAPP_NUM + '?text=' + encodeURIComponent(text);
window.open(whatsappUrl, '_blank');
setStatus('Opening WhatsApp to send your enquiry to Oris Clinic...', false);
form.reset();
});
}
renderProducts();
});
