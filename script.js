// ===== 1. MOBILNÍ MENU =====
const menuBtn = document.getElementById('menuBtn');
const nav = document.getElementById('nav');

menuBtn.addEventListener('click', () => {
  const open = nav.classList.toggle('open');       // přepne třídu "open"
  menuBtn.setAttribute('aria-expanded', open);
});

// ===== 2. PLYNULÉ POSOUVÁNÍ MEZI SEKCEMI =====
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    const target = document.querySelector(link.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: 'smooth' });
    nav.classList.remove('open');                   // zavře menu na mobilu
  });
});

// Stín hlavičky po odskrolování
window.addEventListener('scroll', () => {
  document.getElementById('header').classList.toggle('scrolled', window.scrollY > 20);
});

// ===== 3. ANIMACE PŘI ZOBRAZENÍ SEKCÍ =====
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);             // animace proběhne jen jednou
    }
  });
}, { threshold: 0.15 });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// ===== 4. GALERIE – ZVĚTŠENÍ FOTOGRAFIÍ =====
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');

document.querySelectorAll('.gallery img').forEach(img => {
  img.addEventListener('click', () => {
    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;
    lightbox.classList.add('open');
  });
});
function closeLightbox() { lightbox.classList.remove('open'); }
document.getElementById('lightboxClose').addEventListener('click', closeLightbox);
lightbox.addEventListener('click', e => { if (e.target === lightbox) closeLightbox(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeLightbox(); });

// ===== 5. KONTAKTNÍ FORMULÁŘ – KONTROLA =====
const form = document.getElementById('contactForm');

// Pomocná funkce: zobrazí nebo smaže chybovou hlášku u pole
function setError(id, text) {
  document.getElementById(id + 'Error').textContent = text;
  document.getElementById(id).classList.toggle('invalid', text !== '');
}

form.addEventListener('submit', e => {
  e.preventDefault();
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();
  const success = document.getElementById('formSuccess');
  let ok = true;

  setError('name', name.length < 2 ? 'Zadejte prosím své jméno.' : '');
  setError('email', /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? '' : 'Zadejte platný e-mail.');
  setError('message', message.length < 10 ? 'Zpráva musí mít alespoň 10 znaků.' : '');

  ok = name.length >= 2 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) && message.length >= 10;

  if (ok) {
    success.textContent = 'Děkujeme! Vaše zpráva byla odeslána.';
    form.reset();
  } else {
    success.textContent = '';
  }
});

// ===== 6. ZÁLOŽNÍ ŘEŠENÍ, KDYŽ SE FOTOGRAFIE NENAČTE =====
document.querySelectorAll('img').forEach(img => {
  img.addEventListener('error', () => { img.style.visibility = 'hidden'; });
});
