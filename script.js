document.addEventListener('DOMContentLoaded', () => {
  const loader = document.getElementById('loader');
  if (loader) {
    window.addEventListener('load', () => {
      loader.style.opacity = '0';
      setTimeout(() => loader.remove(), 600);
    });
  }

  const header = document.getElementById('header');
  const menuBtn = document.querySelector('.menu-btn');
  const navMenu = document.querySelector('.nav-menu');
  const navLinks = document.querySelectorAll('.nav-menu a');
  const themeToggle = document.getElementById('theme-toggle');
  const progressBar = document.getElementById('progress-bar');
  const backToTop = document.getElementById('backToTop');
  const resumeModal = document.getElementById('resumeModal');
  const resumePreviewBtn = document.getElementById('resumePreviewBtn');
  const closeModal = document.getElementById('closeModal');
  const typingElement = document.getElementById('typing');
  const sections = document.querySelectorAll('section[id]');
  const revealElements = document.querySelectorAll('.fade-up');
  const counters = document.querySelectorAll('.counter');
  const filterButtons = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');
  const contactForm = document.querySelector('.contact-form');

  const words = ['Java Developer', 'Web Developer', 'Problem Solver', 'UI Enthusiast', 'Creative Coder'];
  let wordIndex = 0;
  let charIndex = 0;
  let deleting = false;

  function typeEffect() {
    if (!typingElement) return;
    const currentWord = words[wordIndex];
    typingElement.textContent = deleting ? currentWord.substring(0, charIndex--) : currentWord.substring(0, charIndex++);

    if (!deleting && charIndex === currentWord.length + 1) {
      deleting = true;
      setTimeout(typeEffect, 1200);
      return;
    }

    if (deleting && charIndex === 0) {
      deleting = false;
      wordIndex = (wordIndex + 1) % words.length;
    }

    setTimeout(typeEffect, deleting ? 50 : 110);
  }

  function handleTheme() {
    const storedTheme = localStorage.getItem('portfolio-theme');
    if (storedTheme === 'light') {
      document.body.classList.add('light');
    } else {
      document.body.classList.remove('light');
    }
  }

  function toggleTheme() {
    document.body.classList.toggle('light');
    const isLight = document.body.classList.contains('light');
    localStorage.setItem('portfolio-theme', isLight ? 'light' : 'dark');
    themeToggle.querySelector('i').className = isLight ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
  }

  function revealOnScroll() {
    const trigger = window.innerHeight - 120;
    revealElements.forEach((element) => {
      const top = element.getBoundingClientRect().top;
      if (top < trigger) element.classList.add('show');
    });
  }

  function animateCounters() {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const counter = entry.target;
          const target = Number(counter.getAttribute('data-target'));
          let count = 0;
          const step = Math.max(1, Math.ceil(target / 80));
          const timer = setInterval(() => {
            count += step;
            if (count >= target) {
              counter.textContent = target;
              clearInterval(timer);
            } else {
              counter.textContent = count;
            }
          }, 20);
          observer.unobserve(counter);
        }
      });
    }, { threshold: 0.7 });

    counters.forEach((counter) => observer.observe(counter));
  }

  function updateActiveNav() {
    let currentId = '';
    sections.forEach((section) => {
      const sectionTop = section.offsetTop - 120;
      const sectionHeight = section.offsetHeight;
      if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
        currentId = section.id;
      }
    });

    navLinks.forEach((link) => {
      link.classList.toggle('active', link.getAttribute('href') === `#${currentId}` || (currentId === '' && link.getAttribute('href') === 'index.html#home'));
    });
  }

  function handleProgress() {
    const scrollTop = document.documentElement.scrollTop;
    const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const progress = scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0;
    if (progressBar) progressBar.style.width = `${progress}%`;
  }

  function toggleBackToTop() {
    if (window.scrollY > 400) {
      backToTop?.classList.add('show');
    } else {
      backToTop?.classList.remove('show');
    }
  }

  menuBtn?.addEventListener('click', () => navMenu?.classList.toggle('active'));
  navLinks.forEach((link) => {
    link.addEventListener('click', () => navMenu?.classList.remove('active'));
  });

  themeToggle?.addEventListener('click', toggleTheme);
  handleTheme();
  typeEffect();
  revealOnScroll();
  animateCounters();
  updateActiveNav();
  handleProgress();
  toggleBackToTop();

  window.addEventListener('scroll', () => {
    revealOnScroll();
    updateActiveNav();
    handleProgress();
    toggleBackToTop();
  });

  if (backToTop) {
    backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  if (resumePreviewBtn && resumeModal) {
    resumePreviewBtn.addEventListener('click', () => {
      resumeModal.classList.add('active');
      document.body.style.overflow = 'hidden';
    });
  }

  if (closeModal && resumeModal) {
    closeModal.addEventListener('click', closeResumeModal);
    resumeModal.addEventListener('click', (event) => {
      if (event.target === resumeModal) closeResumeModal();
    });
  }

  function closeResumeModal() {
    resumeModal.classList.remove('active');
    document.body.style.overflow = '';
  }

  filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
      filterButtons.forEach((btn) => btn.classList.remove('active'));
      button.classList.add('active');
      const filter = button.getAttribute('data-filter');
      projectCards.forEach((card) => {
        const categories = card.getAttribute('data-category') || '';
        const show = filter === 'all' || categories.includes(filter);
        card.style.display = show ? 'block' : 'none';
      });
    });
  });

  if (contactForm) {
    contactForm.addEventListener('submit', (event) => {
      event.preventDefault();
      alert('Thanks for reaching out! Your message has been recorded locally for the demo.');
      contactForm.reset();
    });
  }
});
