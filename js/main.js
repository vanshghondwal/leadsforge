document.addEventListener('DOMContentLoaded', () => {
  // Loader
  const loader = document.getElementById('loader');
  if (loader) {
    setTimeout(() => {
      loader.style.opacity = '0';
      setTimeout(() => loader.remove(), 500);
    }, 800);
  }

  // Custom Cursor
  const cursorDot = document.createElement('div');
  cursorDot.className = 'cursor-dot';
  const cursorOutline = document.createElement('div');
  cursorOutline.className = 'cursor-outline';
  document.body.appendChild(cursorDot);
  document.body.appendChild(cursorOutline);

  window.addEventListener('mousemove', (e) => {
    cursorDot.style.left = `${e.clientX}px`;
    cursorDot.style.top = `${e.clientY}px`;
    
    // Smooth trailing effect for outline
    setTimeout(() => {
      cursorOutline.style.left = `${e.clientX}px`;
      cursorOutline.style.top = `${e.clientY}px`;
    }, 50);
  });

  document.querySelectorAll('a, button, .card').forEach(el => {
    el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
    el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
  });

  // Dark Mode Toggle
  const themeToggle = document.querySelector('.theme-toggle');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  
  if (localStorage.getItem('theme') === 'dark' || (!localStorage.getItem('theme') && prefersDark)) {
    document.documentElement.setAttribute('data-theme', 'dark');
    if(themeToggle) themeToggle.innerHTML = '<i class="ri-sun-line"></i>';
  }

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
      if (isDark) {
        document.documentElement.removeAttribute('data-theme');
        localStorage.setItem('theme', 'light');
        themeToggle.innerHTML = '<i class="ri-moon-line"></i>';
      } else {
        document.documentElement.setAttribute('data-theme', 'dark');
        localStorage.setItem('theme', 'dark');
        themeToggle.innerHTML = '<i class="ri-sun-line"></i>';
      }
    });
  }

  // =============================================
  // AUTO ACTIVE NAV LINK — works on every page
  // =============================================
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link').forEach(link => {
    link.classList.remove('active');
    const linkPage = link.getAttribute('href');
    // Match exactly, or treat empty/root as index
    if (
      linkPage === currentPage ||
      (currentPage === '' && linkPage === 'index.html') ||
      (currentPage === 'index.html' && linkPage === 'index.html')
    ) {
      link.classList.add('active');
    }
  });

  // Scroll Progress and Sticky Navbar
  const scrollProgress = document.getElementById('scroll-progress');
  const navbar = document.querySelector('.navbar');
  const backToTop = document.getElementById('back-to-top');

  window.addEventListener('scroll', () => {
    const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (winScroll / height) * 100;
    
    if (scrollProgress) scrollProgress.style.width = scrolled + '%';

    if (winScroll > 50) {
      if (navbar) navbar.classList.add('scrolled');
    } else {
      if (navbar) navbar.classList.remove('scrolled');
    }

    if (winScroll > 500) {
      if (backToTop) backToTop.classList.add('visible');
    } else {
      if (backToTop) backToTop.classList.remove('visible');
    }
  });

  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // Reveal Animations
  const reveals = document.querySelectorAll('.reveal');
  const revealOnScroll = () => {
    const windowHeight = window.innerHeight;
    const elementVisible = 100;

    reveals.forEach(reveal => {
      const elementTop = reveal.getBoundingClientRect().top;
      if (elementTop < windowHeight - elementVisible) {
        reveal.classList.add('active');
      }
    });
  };
  window.addEventListener('scroll', revealOnScroll);
  revealOnScroll(); // Trigger on load

  // Animated Counters
  const counters = document.querySelectorAll('.stat-number');
  const animateCounters = () => {
    counters.forEach(counter => {
      const target = +counter.getAttribute('data-target');
      const count = +counter.innerText;
      const inc = target / 100;

      if (count < target) {
        counter.innerText = Math.ceil(count + inc);
        setTimeout(animateCounters, 20);
      } else {
        counter.innerText = target + (counter.getAttribute('data-suffix') || '');
      }
    });
  };

  // Setup observer for counters
  if (counters.length > 0) {
    const counterObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCounters();
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });
    
    counters.forEach(counter => counterObserver.observe(counter));
  }

  // =============================================
  // ANIMATED MOBILE NAV
  // =============================================

  // Inject mobile overlay + nav panel if not already present
  if (!document.querySelector('.mobile-nav')) {
    // Build nav links from desktop — carry active class based on current page
    const desktopLinks = document.querySelector('.nav-links');
    let linksHTML = '';
    if (desktopLinks) {
      desktopLinks.querySelectorAll('a').forEach(a => {
        const isActive = a.classList.contains('active') ? 'active' : '';
        linksHTML += `<li><a href="${a.getAttribute('href')}" class="nav-link ${isActive}">${a.textContent.trim()}</a></li>`;
      });
    }

    const overlay = document.createElement('div');
    overlay.className = 'mobile-overlay';
    document.body.appendChild(overlay);

    const mobileNav = document.createElement('nav');
    mobileNav.className = 'mobile-nav';
    mobileNav.setAttribute('aria-label', 'Mobile Navigation');
    mobileNav.innerHTML = `
      <div class="mobile-nav-header">
        <a href="index.html" class="logo">
          <i class="ri-rocket-fill" style="color:var(--primary)"></i>
          Leads<span>Forge</span>
        </a>
        <button class="mobile-nav-close" aria-label="Close menu">
          <i class="ri-close-line"></i>
        </button>
      </div>
      <ul class="mobile-nav-links">${linksHTML}</ul>
      <div class="mobile-nav-cta">
        <a href="book-call.html" class="btn btn-primary">Book Free Call <i class="ri-arrow-right-line"></i></a>
      </div>
    `;
    document.body.appendChild(mobileNav);

    // Replace hamburger button content with animated bars
    const menuBtn = document.querySelector('.mobile-menu-btn');
    if (menuBtn) {
      menuBtn.innerHTML = `
        <div class="ham-icon" aria-hidden="true">
          <span></span><span></span><span></span>
        </div>
      `;
    }

    function openMenu() {
      mobileNav.classList.add('active');
      overlay.classList.add('active');
      if (menuBtn) menuBtn.classList.add('open');
      document.body.style.overflow = 'hidden';
    }

    function closeMenu() {
      mobileNav.classList.remove('active');
      overlay.classList.remove('active');
      if (menuBtn) menuBtn.classList.remove('open');
      document.body.style.overflow = '';
    }

    if (menuBtn) menuBtn.addEventListener('click', () => {
      mobileNav.classList.contains('active') ? closeMenu() : openMenu();
    });

    overlay.addEventListener('click', closeMenu);
    mobileNav.querySelector('.mobile-nav-close').addEventListener('click', closeMenu);

    mobileNav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', closeMenu);
    });
  }
});

