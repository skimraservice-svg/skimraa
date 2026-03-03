const SHEET_URL = 'https://script.google.com/macros/s/AKfycbzxi3G7IIcuBsr4VEU__xK9HRq4XH5eA_ksTEigaiu2gt0ZFfy_iPfcdAg09qnl89Jq/exec';

function toggleMenu() {
  const menu = document.getElementById('mobileMenu');
  const burger = document.getElementById('hamburger');
  menu.classList.toggle('open');
  burger.classList.toggle('open');
}

function closeMenu() {
  document.getElementById('mobileMenu').classList.remove('open');
  document.getElementById('hamburger').classList.remove('open');
}

function checkStep1() {
  const sqm = parseInt(document.getElementById('sqm').value) || 0;
  const w   = parseInt(document.getElementById('windows').value) || 0;
  const section = document.getElementById('priceSection');
  const amount  = document.getElementById('priceAmount');
  const detail  = document.getElementById('priceDetail');

  if (sqm > 0 && w > 0) {
    const total = w * 40;
    amount.textContent = total.toLocaleString('sv-SE') + ' kr';
    detail.textContent = w + ' fönster × 40 kr = ' + total.toLocaleString('sv-SE') + ' kr';
    section.className = 'price-section-visible';
  } else {
    section.className = 'price-section-hidden';
  }
}

function goToStep2() {
  const sqm = document.getElementById('sqm').value;
  const w   = document.getElementById('windows').value;
  const total = (parseInt(w) * 40).toLocaleString('sv-SE');

  document.getElementById('step2Summary').innerHTML =
    `<strong>${w} fönster</strong> · <strong>${sqm} m²</strong> · Pris: <strong>${total} kr</strong>`;

  document.getElementById('step1').style.display = 'none';
  document.getElementById('step2').style.display = 'block';
  document.getElementById('step2').style.animation = 'fadeUp 0.4s ease both';
}

function goToStep1() {
  document.getElementById('step2').style.display = 'none';
  document.getElementById('step1').style.display = 'block';
}

document.getElementById('quoteForm').addEventListener('submit', async function(e) {
  e.preventDefault();
  const btn = document.getElementById('sendBtn');
  btn.disabled = true;
  btn.textContent = 'Skickar...';

  const windows = parseInt(document.getElementById('windows').value) || 0;
  const data = {
    timestamp: new Date().toLocaleString('sv-SE'),
    name:     document.getElementById('name').value,
    address:  document.getElementById('address').value,
    email:    document.getElementById('email').value,
    phone:    document.getElementById('phone').value,
    sqm:      document.getElementById('sqm').value,
    windows:  windows,
    price:    windows * 40
  };

  await fetch(SHEET_URL, {
    method: 'POST',
    mode: 'no-cors',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });

  document.getElementById('quoteForm').reset();
  document.getElementById('priceSection').className = 'price-section-hidden';
  document.getElementById('step2').style.display = 'none';
  document.getElementById('step1').style.display = 'block';
  document.getElementById('popup').classList.add('show');

  btn.disabled = false;
  btn.textContent = 'Skicka offertförfrågan →';
});

function closePopup() {
  document.getElementById('popup').classList.remove('show');
}

// Scroll reveal
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('visible'), i * 100);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.service-card, .why-card, .strategy-text, .strategy-image, .solutions-image, .solutions-text, .quote-card')
  .forEach(el => { el.classList.add('reveal'); observer.observe(el); });