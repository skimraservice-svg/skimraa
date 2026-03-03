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
  
  function toggleFaq(el) {
    const answer = el.nextElementSibling;
    const isOpen = el.classList.contains('open');
  
    // Stäng alla öppna
    document.querySelectorAll('.faq-q.open').forEach(q => {
      q.classList.remove('open');
      q.nextElementSibling.classList.remove('open');
    });
  
    // Öppna klickad om den var stängd
    if (!isOpen) {
      el.classList.add('open');
      answer.classList.add('open');
    }
  }
  
  document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();

    const name    = document.getElementById('cname').value;
    const phone   = document.getElementById('cphone').value;
    const email   = document.getElementById('cemail').value;
    const subject = document.getElementById('csubject').value;
    const message = document.getElementById('cmessage').value;

    const body = `Namn: ${name}\nTelefon: ${phone}\nE-post: ${email}\n\n${message}`;

    window.location.href = `mailto:din@email.se?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });
  
  function closeContactPopup() {
    document.getElementById('contactPopup').classList.remove('show');
  }
  
  // Scroll reveal
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add('visible'), i * 80);
      }
    });
  }, { threshold: 0.1 });
  
  document.querySelectorAll('.info-card, .faq-item, .contact-form-wrap')
    .forEach(el => { el.classList.add('reveal'); observer.observe(el); });