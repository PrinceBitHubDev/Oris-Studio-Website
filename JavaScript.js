const WHATSAPP_NUM = '27673509533';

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
].map(p => ({ image: 'Images/' + p[0], name: p[1], category: p[2], price: p[3], desc: p[4] }));

const services = [
  'Drips & IV Therapy: Vitamin Drip (R400)', 'Drips & IV Therapy: IV Glow Glutathione Drip (R700)',
  'Drips & IV Therapy: Extra IV Glow Drip (R800)', 'Drips & IV Therapy: Miracle Whitening Drip (R1 500)',
  'Drips & IV Therapy: 3 in 1 Whitening Drip (R1 100)', 'Skincare Services: Deep Facial Cleansing (R300)',
  'Skincare Services: Microneedling (R500)', 'Skincare Services: Algae Peel (R550)', 'Skincare Services: BB Glow (R500)',
  'Other Services: Teeth Whitening (R500)', 'Other Services: Skin Tag Removal (R500)',
  'Other Services: Lipo Injections (R600)', 'Other Services: Body Contouring (R500)',
  'Other Services: Back Deep Cleansing (R300)', 'Additional Services: Foot Exfoliation (R350)',
  'Additional Services: Cellulite Treatment (R250)', 'Additional Services: Butt, Hip, Breast Lifting & Firming (R300)',
  'Additional Services: Wood Therapy (R500)'
];

document.addEventListener('DOMContentLoaded', () => {
  const $ = id => document.getElementById(id);
  let activeCat = 'All';

  // 1. Mobile Toggle Menu
  $('menuBtn')?.addEventListener('click', () => $('navLinks')?.classList.toggle('open'));

  // 2. Populate Enquiry Dropdown
  const selectEl = $('enquiryType');
  if (selectEl) {
    products.forEach(p => selectEl.add(new Option(`Product: ${p.name} — R${p.price.toFixed(2)}`, `Product: ${p.name} (R${p.price})`)));
    services.forEach(s => selectEl.add(new Option(s, s)));
    const q = new URLSearchParams(location.search).get('enquiry');
    if (q) {
      const match = [...selectEl.options].find(o => o.value.toLowerCase().includes(q.toLowerCase()));
      if (match) selectEl.value = match.value;
    }
  }

  // 3. Render Products & Select Helper
  function renderProducts() {
    const grid = $('productGrid');
    if (!grid) return;
    const term = ($('searchInput')?.value || '').toLowerCase();
    const list = products.filter(p =>
      (activeCat === 'All' || p.category.toLowerCase() === activeCat.toLowerCase() || (activeCat === 'Serums' && p.category === 'Serum')) &&
      (p.name + p.category + p.desc).toLowerCase().includes(term)
    );

    grid.innerHTML = '';
    list.forEach(p => {
      const card = document.createElement('article');
      card.className = 'card';
      card.innerHTML = '<div><img class="product-img"><div class="product-tag"></div><h3></h3><p></p></div><div><div class="product-price"></div><button type="button" class="btn btn-navy full-btn">Enquire About Product</button></div>';
      const img = card.querySelector('img');
      img.src = p.image;
      img.alt = p.name;
      img.onerror = () => img.style.display = 'none';
      card.querySelector('.product-tag').textContent = p.category;
      card.querySelector('h3').textContent = p.name;
      card.querySelector('p').textContent = p.desc;
      card.querySelector('.product-price').textContent = 'R' + p.price.toFixed(2);
      card.querySelector('button').onclick = () => {
        if (selectEl) selectEl.value = `Product: ${p.name} (R${p.price})`;
        if ($('helpMessage') && !$('helpMessage').value) $('helpMessage').value = `Hi Oris Clinic, I would like to enquire about ${p.name}.`;
        $('enquiry-section')?.scrollIntoView({ behavior: 'smooth' });
        $('custName')?.focus();
      };
      grid.appendChild(card);
    });
  }

  $('categoryPills')?.addEventListener('click', e => {
    const pill = e.target.closest('.pill');
    if (!pill) return;
    activeCat = pill.dataset.category;
    document.querySelectorAll('.pill').forEach(b => b.classList.toggle('active', b === pill));
    renderProducts();
  });
  $('searchInput')?.addEventListener('input', renderProducts);

  // 4. Validation (Email Optional) & WhatsApp Submit
  $('custPhone')?.addEventListener('input', e => e.target.value = e.target.value.replace(/(?!^\+)[^\d]/g, ''));

  $('enquiryForm')?.addEventListener('submit', e => {
    e.preventDefault();
    const box = $('formStatus'), name = $('custName').value.trim(), email = $('custEmail').value.trim(), phone = $('custPhone').value.trim(), type = selectEl.value, msg = $('helpMessage').value.trim();
    const setStatus = (txt, err) => {
      if (!box) return alert(txt);
      box.textContent = txt;
      box.style.cssText = `display:block;background:${err ? '#fef2f2' : '#ecfdf5'};color:${err ? '#991b1b' : '#065f46'};border-color:${err ? '#fecaca' : '#a7f3d0'}`;
    };

    if (name.length < 2) return setStatus('Please enter your full name.', true);
    if (email !== '' && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return setStatus('Please enter a valid email address or leave it blank.', true);
    if (!/^(0|27)\d{9}$/.test(phone.replace(/\D/g, ''))) return setStatus('Please enter a valid 10-digit phone number (e.g. 0673509533).', true);

    const text = 'Hello Oris Clinic and Aesthetics, I would like to submit an enquiry:\n\n' +
      '*Name:* ' + name + '\n' +
      '*Email:* ' + (email || 'Not provided') + '\n' +
      '*Phone:* ' + phone + '\n' +
      '*Enquiry:* ' + type + '\n' +
      '*Details:* ' + msg;

    window.open('https://' + 'wa.me/' + WHATSAPP_NUM + '?text=' + encodeURIComponent(text), '_blank');
    setStatus('Opening WhatsApp to send your enquiry to Oris Clinic...', false);
    e.target.reset();
  });

  renderProducts();
});
