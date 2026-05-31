// PulseCode AI Website - Main App
document.addEventListener('DOMContentLoaded', () => {

  // ===== Mobile Menu =====
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => {
      mobileMenu.classList.toggle('active');
    });
  }

  // ===== Particles =====
  const particlesContainer = document.getElementById('particles');
  if (particlesContainer) {
    for (let i = 0; i < 30; i++) {
      const p = document.createElement('div');
      p.className = 'particle';
      p.style.left = Math.random() * 100 + '%';
      p.style.animationDelay = Math.random() * 8 + 's';
      p.style.animationDuration = (6 + Math.random() * 4) + 's';
      if (Math.random() > 0.5) p.style.background = '#00d4ff';
      if (Math.random() > 0.7) p.style.background = '#b44fff';
      particlesContainer.appendChild(p);
    }
  }

  // ===== Login Modal =====
  const loginModal = document.getElementById('login-modal');
  const modalBackdrop = loginModal?.querySelector('.modal-backdrop');
  const modalClose = document.getElementById('modal-close');
  const modalCancel = document.getElementById('modal-cancel');
  const navLogin = document.getElementById('nav-login');
  const heroLogin = document.getElementById('hero-login');
  const mobileLogin = document.getElementById('mobile-login');

  const authProviders = document.getElementById('auth-providers');
  const authLoading = document.getElementById('auth-loading');
  const authSuccess = document.getElementById('auth-success');
  const authDone = document.getElementById('auth-done');

  function openModal() {
    if (!loginModal) return;
    loginModal.classList.add('active');
    authProviders.classList.remove('hidden');
    authLoading.classList.add('hidden');
    authSuccess.classList.add('hidden');
  }
  function closeModal() {
    if (loginModal) loginModal.classList.remove('active');
  }

  navLogin?.addEventListener('click', openModal);
  heroLogin?.addEventListener('click', openModal);
  mobileLogin?.addEventListener('click', openModal);
  modalClose?.addEventListener('click', closeModal);
  modalCancel?.addEventListener('click', closeModal);
  modalBackdrop?.addEventListener('click', closeModal);
  authDone?.addEventListener('click', closeModal);

  // ===== Google Auth =====
  const googleAuthBtn = document.getElementById('google-auth-btn');
  googleAuthBtn?.addEventListener('click', () => {
    const backendUrl = 'http://localhost:8000';
    authProviders.classList.add('hidden');
    authLoading.classList.remove('hidden');

    // Try to reach backend, show error if not available
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 3000);

    fetch(backendUrl + '/api/auth/google/login', { signal: controller.signal })
      .then((res) => {
        clearTimeout(timeout);
        if (res.ok || res.redirected) {
          window.location.href = backendUrl + '/api/auth/google/login';
        } else {
          throw new Error('not available');
        }
      })
      .catch(() => {
        clearTimeout(timeout);
        authLoading.classList.add('hidden');
        authProviders.classList.remove('hidden');
        alert('🔌 Backend server is not running.\n\nTo enable sign-in, start the backend:\n\ncd backend\npython -m uvicorn app.main:app --port 8000\n\nOr download PulseCode IDE for full auth support.');
      });
  });

  // ===== GitHub Auth =====
  const githubAuthBtn = document.getElementById('github-auth-btn');
  githubAuthBtn?.addEventListener('click', () => {
    const backendUrl = 'http://localhost:8000';
    authProviders.classList.add('hidden');
    authLoading.classList.remove('hidden');

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 3000);

    fetch(backendUrl + '/api/auth/github/login', { signal: controller.signal })
      .then((res) => {
        clearTimeout(timeout);
        if (res.ok || res.redirected) {
          window.location.href = backendUrl + '/api/auth/github/login';
        } else {
          throw new Error('not available');
        }
      })
      .catch(() => {
        clearTimeout(timeout);
        authLoading.classList.add('hidden');
        authProviders.classList.remove('hidden');
        alert('🔌 Backend server is not running.\n\nTo enable sign-in, start the backend:\n\ncd backend\npython -m uvicorn app.main:app --port 8000\n\nOr download PulseCode IDE for full auth support.');
      });
  });

  // ===== Check for OAuth callback =====
  const params = new URLSearchParams(window.location.search);
  const authSuccessParam = params.get('success');
  const authCode = params.get('code');
  if (authSuccessParam === 'true' || authCode) {
    openModal();
    authProviders.classList.add('hidden');
    authLoading.classList.add('hidden');
    authSuccess.classList.remove('hidden');
    window.history.replaceState({}, document.title, window.location.pathname);
  }

  // ===== Download Platform Selection =====
  const platformBtns = document.querySelectorAll('.platform-btn');
  const downloadOsName = document.getElementById('download-os-name');
  platformBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      platformBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const os = btn.dataset.os;
      const names = { mac: 'macOS', windows: 'Windows', linux: 'Linux' };
      if (downloadOsName) downloadOsName.textContent = names[os] || 'macOS';
    });
  });

  // ===== Auto-detect OS =====
  const userAgent = navigator.userAgent.toLowerCase();
  let detectedOs = 'mac';
  if (userAgent.includes('win')) detectedOs = 'windows';
  else if (userAgent.includes('linux')) detectedOs = 'linux';
  const detectedBtn = document.querySelector(`.platform-btn[data-os="${detectedOs}"]`);
  if (detectedBtn) detectedBtn.click();

  // ===== Smooth scroll for anchor links =====
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      e.preventDefault();
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        mobileMenu?.classList.remove('active');
      }
    });
  });

  // ===== Nav scroll effect =====
  const nav = document.querySelector('.nav');
  window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    if (currentScroll > 50) {
      nav.style.background = 'rgba(8,8,15,0.95)';
    } else {
      nav.style.background = 'rgba(8,8,15,0.8)';
    }
  });

  // ===== Intersection Observer for animations =====
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.feature-card, .pricing-card, .step').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
  });

  console.log('🚀 PulseCode AI Website loaded');
});
