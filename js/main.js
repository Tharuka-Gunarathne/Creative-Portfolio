/* ==========================================================================
   BIS PORTFOLIO - THARUKA GUNARATHNE
   Interactive JavaScript Functionality
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  // 1. TYPEWRITER EFFECT IN HERO SECTION
  const typewriterElement = document.getElementById('typewriter');
  const typewriterWords = [
    "DevOps & SRE Engineering",
    "AWS Cloud Architecture",
    "CIMA Strategic Accounting",
    "Systems Analysis & Web Dev",
    "AIESEC Leadership & IR"
  ];
  let wordIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typeSpeed = 100;

  function typeEffect() {
    const currentWord = typewriterWords[wordIndex];

    if (isDeleting) {
      typewriterElement.textContent = currentWord.substring(0, charIndex - 1);
      charIndex--;
      typeSpeed = 50;
    } else {
      typewriterElement.textContent = currentWord.substring(0, charIndex + 1);
      charIndex++;
      typeSpeed = 100;
    }

    if (!isDeleting && charIndex === currentWord.length) {
      isDeleting = true;
      typeSpeed = 1800; // Pause at end of word
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      wordIndex = (wordIndex + 1) % typewriterWords.length;
      typeSpeed = 400; // Pause before typing next word
    }

    setTimeout(typeEffect, typeSpeed);
  }

  if (typewriterElement) {
    typeEffect();
  }


  // 2. THEME TOGGLE (DARK / LIGHT MODE)
  const themeToggleBtn = document.getElementById('theme-toggle-btn');
  const themeIcon = document.getElementById('theme-icon');
  const currentTheme = localStorage.getItem('portfolio-theme') || 'dark';

  function setTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('portfolio-theme', theme);
    if (themeIcon) {
      if (theme === 'light') {
        themeIcon.className = 'fa-solid fa-sun';
      } else {
        themeIcon.className = 'fa-solid fa-moon';
      }
    }
  }

  setTheme(currentTheme);

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      const activeTheme = document.documentElement.getAttribute('data-theme');
      const newTheme = activeTheme === 'dark' ? 'light' : 'dark';
      setTheme(newTheme);
    });
  }


  // 3. MOBILE NAVIGATION HAMBURGER TOGGLE
  const hamburgerBtn = document.getElementById('hamburger-btn');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  if (hamburgerBtn && navMenu) {
    hamburgerBtn.addEventListener('click', () => {
      navMenu.classList.toggle('active');
    });

    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('active');
      });
    });
  }


  // 4. ACTIVE PAGE NAVIGATION HIGHLIGHT
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  navLinks.forEach(link => {
    const linkPath = link.getAttribute('href');
    if (linkPath === currentPath || (currentPath === '' && linkPath === 'index.html')) {
      link.classList.add('active');
    }
  });


  // 5. SKILLS CATEGORY FILTERING & ANIMATED PROGRESS BARS
  const filterBtns = document.querySelectorAll('.skills-filter .filter-btn');
  const skillCards = document.querySelectorAll('.skill-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');

      skillCards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (filter === 'all' || category === filter) {
          card.style.display = 'flex';
          setTimeout(() => { card.style.opacity = '1'; }, 50);
        } else {
          card.style.opacity = '0';
          card.style.display = 'none';
        }
      });
    });
  });

  // Skills Progress Bar Fill
  const progressBars = document.querySelectorAll('.progress-bar-fill');
  if (progressBars.length > 0) {
    progressBars.forEach(bar => {
      const targetWidth = bar.getAttribute('data-progress');
      setTimeout(() => {
        bar.style.width = targetWidth;
      }, 200);
    });
  }


  // 6. PROJECTS MODAL POPUP & DATA
  const projectsData = {
    "1": {
      title: "Uni Connect",
      category: "University Collaboration Platform",
      img: "assets/projects/uni-connect.jpeg",
      methodology: "Agile Software Development & Scrum Methodology",
      repository: "https://github.com/Department-of-IT-FMSC-USJ/oop-project-final-uni-connect",
      tech: ["Astro.js", "Svelte", "Java", "Spring Boot", "PostgreSQL", "REST APIs", "Docker", "Nginx", "Microsoft Azure", "Jitsi Meet", "CompreFace"],
      summary: "A comprehensive university platform that improves seamless communication, student–mentor interaction, academic and industry engagement, team coordination, knowledge sharing, and digital connectivity.",
      details: [
        "Built a modern frontend with Astro.js and Svelte, supported by Java and Spring Boot REST APIs.",
        "Designed the application around PostgreSQL, Docker, Nginx, and Microsoft Azure deployment workflows.",
        "Integrated Jitsi Meet and CompreFace to support connected and collaborative university experiences.",
        "Delivered as a nine-member team using Agile practices, Scrum, sprint planning, daily stand-ups, GitHub, and ClickUp."
      ]
    },
    "2": {
      title: "OneID",
      category: "E-Government Service Platform",
      img: "assets/projects/oneid.jpeg",
      methodology: "System Analysis, Application Design & Collaborative Development",
      repository: "https://github.com/Department-of-IT-FMSC-USJ/group-project-group-4",
      tech: ["HTML", "CSS", "JavaScript", "PHP", "MySQL", "Figma", "GitHub", "VS Code"],
      summary: "A secure and user-friendly e-government application that centralizes NIC verification, birth certificate services, and online fine payments.",
      details: [
        "Designed connected service journeys for National Identity Card verification, birth certificate access, and online fine payments.",
        "Built the frontend with HTML, CSS, and JavaScript, supported by PHP and a MySQL database.",
        "Focused the design on improving access to public services, reducing manual paperwork, and supporting operational efficiency.",
        "Applied Figma, GitHub, and VS Code in a collaborative development workflow aligned with real-world digital transformation needs."
      ]
    },
    "3": {
      title: "OmniChannel E-Commerce Customer Insights Portal",
      category: "Web Application & Customer Analytics",
      img: "assets/projects/ecommerce_portal.png",
      methodology: "User-Centered Design & Agile Sprints",
      tech: ["JavaScript (ES6+)", "REST API", "HTML5", "Vanilla CSS3", "Chart.js"],
      summary: "A high-performance web dashboard providing online retailers with visual analytics into customer conversion funnels, checkout drop-off rates, and cart abandonment triggers.",
      details: [
        "Engineered responsive conversion funnel visualizer tracking 4-step buyer journeys.",
        "Integrated geographic sales heatmaps and transaction velocity timeline indicators.",
        "Optimized frontend DOM rendering for 60fps smooth animations and zero external heavy UI dependencies.",
        "Incorporated customized alert notifications for anomalous traffic spikes or drop-offs."
      ]
    }
  };

  const projectModal = document.getElementById('project-modal');
  const modalCloseBtn = document.getElementById('modal-close-btn');
  const modalBodyContent = document.getElementById('modal-body-content');
  const openModalBtns = document.querySelectorAll('.open-modal-btn');

  function openProjectModal(projectId) {
    const data = projectsData[projectId];
    if (!data) return;

    const techBadges = data.tech.map(t => `<span class="tech-tag">${t}</span>`).join(' ');
    const detailItems = data.details.map(d => `<li><i class="fa-solid fa-check" style="color: var(--accent-emerald); margin-right: 0.5rem;"></i> ${d}</li>`).join('');

    modalBodyContent.innerHTML = `
      <div style="text-align: center; margin-bottom: 1.5rem;">
        <span class="badge" style="margin-bottom: 0.5rem;"><i class="fa-solid fa-diagram-project"></i> ${data.category}</span>
        <h2 style="font-size: 1.8rem; margin-top: 0.3rem;">${data.title}</h2>
      </div>

      <img src="${data.img}" alt="${data.title}" style="width: 100%; height: 260px; object-fit: cover; border-radius: 16px; margin-bottom: 1.5rem; border: 1px solid var(--border-color);">

      <div style="display: flex; flex-direction: column; gap: 1rem;">
        <div>
          <h4 style="font-size: 1rem; color: var(--accent-primary); margin-bottom: 0.3rem;">Methodology Used</h4>
          <p style="color: var(--text-heading); font-weight: 600;">${data.methodology}</p>
        </div>

        <div>
          <h4 style="font-size: 1rem; color: var(--accent-primary); margin-bottom: 0.5rem;">Technologies & Frameworks</h4>
          <div class="project-tags">${techBadges}</div>
        </div>

        <div>
          <h4 style="font-size: 1rem; color: var(--accent-primary); margin-bottom: 0.4rem;">Project Summary</h4>
          <p style="color: var(--text-muted); font-size: 0.95rem;">${data.summary}</p>
        </div>

        <a class="btn btn-outline btn-sm" href="${data.repository}" target="_blank" rel="noopener noreferrer" style="width: fit-content;">
          <i class="fa-brands fa-github"></i> View Repository
        </a>

        <div>
          <h4 style="font-size: 1rem; color: var(--accent-primary); margin-bottom: 0.4rem;">Key Highlights & System Architecture</h4>
          <ul style="list-style: none; display: flex; flex-direction: column; gap: 0.5rem; font-size: 0.9rem; color: var(--text-main);">
            ${detailItems}
          </ul>
        </div>
      </div>
    `;

    projectModal.classList.add('active');
  }

  openModalBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const pId = btn.getAttribute('data-project');
      openProjectModal(pId);
    });
  });

  if (modalCloseBtn) {
    modalCloseBtn.addEventListener('click', () => {
      projectModal.classList.remove('active');
    });
  }

  if (projectModal) {
    projectModal.addEventListener('click', (e) => {
      if (e.target === projectModal) {
        projectModal.classList.remove('active');
      }
    });
  }


  // 7. CONTACT FORM VALIDATION & INTERACTIVE SUBMISSION
  const contactForm = document.getElementById('contact-form');
  const nameInput = document.getElementById('form-name');
  const emailInput = document.getElementById('form-email');
  const messageInput = document.getElementById('form-message');
  const submitBtn = document.getElementById('form-submit-btn');

  const errorName = document.getElementById('error-name');
  const errorEmail = document.getElementById('error-email');
  const errorMessage = document.getElementById('error-message');
  const toastNotification = document.getElementById('toast-notification');

  function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(String(email).toLowerCase());
  }

  function showToast(msg) {
    if (toastNotification) {
      if (msg) {
        document.getElementById('toast-message-text').textContent = msg;
      }
      toastNotification.classList.add('show');
      setTimeout(() => {
        toastNotification.classList.remove('show');
      }, 4000);
    }
  }

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      let isValid = true;

      // Validate Name
      if (!nameInput.value.trim()) {
        errorName.style.display = 'block';
        isValid = false;
      } else {
        errorName.style.display = 'none';
      }

      // Validate Email
      if (!validateEmail(emailInput.value.trim())) {
        errorEmail.style.display = 'block';
        isValid = false;
      } else {
        errorEmail.style.display = 'none';
      }

      // Validate Message
      if (messageInput.value.trim().length < 10) {
        errorMessage.style.display = 'block';
        isValid = false;
      } else {
        errorMessage.style.display = 'none';
      }

      if (isValid) {
        // Show loading state
        const originalBtnText = submitBtn.innerHTML;
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Sending...';

        setTimeout(() => {
          submitBtn.disabled = false;
          submitBtn.innerHTML = originalBtnText;
          contactForm.reset();
          showToast(`Thank you, ${nameInput.value || 'friend'}! Your message has been sent successfully.`);
        }, 1200);
      }
    });
  }

});
