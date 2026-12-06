(function () {
  const root = document.documentElement;
  const themeToggle = document.getElementById('theme-toggle');
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const toast = document.getElementById('toast');
  const yearEl = document.getElementById('year');

  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // Theme initialization
  const savedTheme = localStorage.getItem('portfolio-theme');
  if (savedTheme === 'light' || savedTheme === 'dark') {
    root.setAttribute('data-theme', savedTheme);
  }

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const current = root.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
      const next = current === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      localStorage.setItem('portfolio-theme', next);
    });
  }

  // Mobile navigation drawer
  if (mobileMenuBtn && mobileDrawer) {
    mobileMenuBtn.addEventListener('click', () => {
      const isOpen = !mobileDrawer.hasAttribute('hidden');
      if (isOpen) {
        mobileDrawer.setAttribute('hidden', '');
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
      } else {
        mobileDrawer.removeAttribute('hidden');
        mobileMenuBtn.setAttribute('aria-expanded', 'true');
      }
    });

    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileDrawer.setAttribute('hidden', '');
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Hero console tabs
  const consoleTabs = document.querySelectorAll('[data-console-tab]');
  const panelProfile = document.getElementById('panel-profile');
  const panelClassifier = document.getElementById('panel-classifier');

  consoleTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const target = tab.getAttribute('data-console-tab');
      consoleTabs.forEach((btn) => {
        const active = btn === tab;
        btn.classList.toggle('active', active);
        btn.setAttribute('aria-selected', String(active));
      });

      if (panelProfile && panelClassifier) {
        if (target === 'profile') {
          panelProfile.removeAttribute('hidden');
          panelClassifier.setAttribute('hidden', '');
        } else {
          panelClassifier.removeAttribute('hidden');
          panelProfile.setAttribute('hidden', '');
        }
      }
    });
  });

  // Interactive Sigmoid classifier concept demo
  const inpRedness = document.getElementById('inp-redness');
  const inpRoundness = document.getElementById('inp-roundness');
  const inpSmoothness = document.getElementById('inp-smoothness');
  const inpSize = document.getElementById('inp-size');

  const valRedness = document.getElementById('val-redness');
  const valRoundness = document.getElementById('val-roundness');
  const valSmoothness = document.getElementById('val-smoothness');
  const valSize = document.getElementById('val-size');

  const demoBar = document.getElementById('demo-bar');
  const demoScore = document.getElementById('demo-score');
  const demoClass = document.getElementById('demo-class');

  function updateDemo() {
    if (!inpRedness || !inpRoundness || !inpSmoothness || !inpSize) return;
    const r = parseFloat(inpRedness.value);
    const rd = parseFloat(inpRoundness.value);
    const s = parseFloat(inpSmoothness.value);
    const sz = parseFloat(inpSize.value);

    if (valRedness) valRedness.textContent = r.toFixed(2);
    if (valRoundness) valRoundness.textContent = rd.toFixed(2);
    if (valSmoothness) valSmoothness.textContent = s.toFixed(2);
    if (valSize) valSize.textContent = sz.toFixed(2);

    // Weighted linear combination + sigmoid activation (conceptual visualization)
    const z = 2.6 * r + 2.1 * rd + 1.5 * s + 1.1 * sz - 4.05;
    const prob = 1 / (1 + Math.exp(-z));
    const pct = Math.round(prob * 100);

    if (demoBar) {
      demoBar.style.width = `${pct}%`;
      demoBar.style.backgroundColor = prob >= 0.5 ? 'var(--accent)' : 'var(--warning)';
    }
    if (demoScore) {
      demoScore.textContent = prob.toFixed(2);
    }
    if (demoClass) {
      const isApple = prob >= 0.5;
      demoClass.textContent = isApple ? 'Apple' : 'Not Apple';
      demoClass.className = `pred-pill ${isApple ? 'pred-apple' : 'pred-other'}`;
    }
  }

  [inpRedness, inpRoundness, inpSmoothness, inpSize].forEach((input) => {
    if (input) {
      input.addEventListener('input', updateDemo);
    }
  });
  updateDemo();

  // Project category filtering
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.getAttribute('data-filter');
      filterBtns.forEach((b) => b.classList.toggle('active', b === btn));

      projectCards.forEach((card) => {
        const category = card.getAttribute('data-category');
        if (filter === 'all' || category === filter) {
          card.removeAttribute('hidden');
        } else {
          card.setAttribute('hidden', '');
        }
      });
    });
  });

  // Active nav highlight on scroll
  const sections = document.querySelectorAll('main section[id]');
  const navLinks = document.querySelectorAll('.nav-links a');

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          navLinks.forEach((link) => {
            link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
          });
        }
      });
    },
    { rootMargin: '-35% 0px -55% 0px' }
  );

  sections.forEach((sec) => observer.observe(sec));

  // Toast helper
  let toastTimer;
  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.removeAttribute('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.setAttribute('hidden', '');
    }, 2600);
  }

  // Copy to clipboard buttons
  document.querySelectorAll('.copy-btn').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const text = btn.getAttribute('data-copy');
      if (!text) return;
      try {
        await navigator.clipboard.writeText(text);
        showToast(`Copied "${text}" to clipboard`);
      } catch {
        showToast(`Copy failed — ${text}`);
      }
    });
  });

  // Contact form -> mailto composer
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('sender-name')?.value.trim() || '';
      const subject = document.getElementById('sender-subject')?.value.trim() || 'Portfolio Inquiry';
      const message = document.getElementById('sender-message')?.value.trim() || '';

      const body = `Hi Ayushman,\n\n${message}\n\nBest regards,\n${name}`;
      const mailtoUrl = `mailto:ayushmanpandey39@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      window.location.href = mailtoUrl;
      showToast('Opening your email client...');
    });
  }
})();
