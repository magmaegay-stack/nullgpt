// NullGPT Landing Page Interactive Scripts & Multi-Language Support

document.addEventListener('DOMContentLoaded', () => {
  // 1. Multi-Language Switcher (Default: English)
  const langSelector = document.getElementById('langSelector');
  const langBtn = document.getElementById('langBtn');
  const langDropdown = document.getElementById('langDropdown');
  const currentFlag = document.getElementById('currentFlag');
  const currentCode = document.getElementById('currentCode');
  const langOptions = document.querySelectorAll('.lang-opt');

  const flags = {
    en: '🇬🇧',
    it: '🇮🇹',
    tr: '🇹🇷',
    fr: '🇫🇷',
    es: '🇪🇸'
  };

  function setLanguage(lang) {
    if (!translations || !translations[lang]) lang = 'en';

    document.documentElement.lang = lang;
    currentFlag.textContent = flags[lang] || '🇬🇧';
    currentCode.textContent = lang.toUpperCase();

    // Aggiorna classe attiva nel menu
    langOptions.forEach(opt => {
      if (opt.getAttribute('data-lang') === lang) {
        opt.classList.add('active');
      } else {
        opt.classList.remove('active');
      }
    });

    // Applica tutte le traduzioni presenti nella pagina
    const elements = document.querySelectorAll('[data-i18n]');
    elements.forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (translations[lang] && translations[lang][key] !== undefined) {
        el.innerHTML = translations[lang][key];
      }
    });

    // Salva preferenza
    try {
      localStorage.setItem('nullgpt_lang', lang);
    } catch {}

    // Ricalcola altezza accordion FAQ aperto se presente
    const openFaq = document.querySelector('.faq-item.active .faq-answer');
    if (openFaq) {
      openFaq.style.maxHeight = openFaq.scrollHeight + 'px';
    }
  }

  // Toggle Dropdown
  if (langBtn && langSelector) {
    langBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = langSelector.classList.contains('open');
      if (isOpen) {
        langSelector.classList.remove('open');
        langBtn.setAttribute('aria-expanded', 'false');
      } else {
        langSelector.classList.add('open');
        langBtn.setAttribute('aria-expanded', 'true');
      }
    });

    // Click su opzione lingua
    langOptions.forEach(opt => {
      opt.addEventListener('click', (e) => {
        e.stopPropagation();
        const selectedLang = opt.getAttribute('data-lang');
        setLanguage(selectedLang);
        langSelector.classList.remove('open');
        langBtn.setAttribute('aria-expanded', 'false');
      });
    });

    // Chiudi dropdown al click all'esterno
    document.addEventListener('click', (e) => {
      if (!langSelector.contains(e.target)) {
        langSelector.classList.remove('open');
        langBtn.setAttribute('aria-expanded', 'false');
      }
    });

    // Chiudi con tasto Escape
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        langSelector.classList.remove('open');
        langBtn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // Inizializza lingua: salvata oppure Default Inglese (en)
  const savedLang = (() => {
    try { return localStorage.getItem('nullgpt_lang'); } catch { return null; }
  })();
  setLanguage(savedLang && translations[savedLang] ? savedLang : 'en');


  // 2. FAQ Accordion Logic
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    const answer = item.querySelector('.faq-answer');

    question.addEventListener('click', () => {
      const isActive = item.classList.contains('active');
      
      // Chiudi tutti gli altri
      faqItems.forEach(otherItem => {
        otherItem.classList.remove('active');
        otherItem.querySelector('.faq-answer').style.maxHeight = null;
      });

      // Toggle quello cliccato
      if (!isActive) {
        item.classList.add('active');
        answer.style.maxHeight = answer.scrollHeight + 'px';
      }
    });
  });

  // 3. Cyber Particles Background Canvas
  const canvas = document.getElementById('bg-canvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;

    window.addEventListener('resize', () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    });

    const particles = [];
    const count = Math.min(width > 768 ? 60 : 30, 80);

    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: Math.random() * 1.8 + 0.6,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        alpha: Math.random() * 0.5 + 0.2
      });
    }

    function animate() {
      ctx.clearRect(0, 0, width, height);

      // Disegna particelle
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(96, 165, 250, ${p.alpha})`;
        ctx.fill();

        // Disegna linee di collegamento vicine
        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dist = Math.hypot(p.x - p2.x, p.y - p2.y);
          if (dist < 130) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = `rgba(59, 130, 246, ${0.12 * (1 - dist / 130)})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }

      requestAnimationFrame(animate);
    }
    animate();
  }

  // 4. Smooth entrance reveal for cards on scroll
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.feature-card, .platform-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
  });
});
