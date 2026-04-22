// ===========================
// HAMBURGER MENU
// ===========================
const hamburger = document.getElementById('hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});

// ===========================
// ACTIVE NAV LINK ON SCROLL
// ===========================
const sections = document.querySelectorAll('section[id]');
const navItems = document.querySelectorAll('.nav-links a');

function updateActiveNav() {
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 100;
    if (window.scrollY >= sectionTop) {
      current = section.getAttribute('id');
    }
  });
  navItems.forEach(a => {
    a.classList.remove('active');
    if (a.getAttribute('href') === '#' + current) {
      a.classList.add('active');
    }
  });
}

window.addEventListener('scroll', updateActiveNav);

// ===========================
// SCROLL FADE-IN ANIMATION
// ===========================
const fadeEls = document.querySelectorAll(
  '.course-card, .skill-item, .project-card, .testimonial-card, .about-grid, .contact-inner, .hero-content, .hero-visual'
);

fadeEls.forEach(el => el.classList.add('fade-in'));

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, 80);
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

fadeEls.forEach(el => observer.observe(el));

// Staggered delay for grid children
document.querySelectorAll('.courses-grid, .skills-grid, .projects-grid, .testimonials-grid').forEach(grid => {
  Array.from(grid.children).forEach((child, i) => {
    child.style.transitionDelay = `${i * 80}ms`;
  });
});

// ===========================
// CONTACT FORM
// ===========================
function handleForm(e) {
  e.preventDefault();
  const btn = e.target.querySelector('button[type="submit"]');
  const msg = document.getElementById('form-msg');
  btn.textContent = 'Sending...';
  btn.disabled = true;

  // Simulate sending (replace with EmailJS or Formspree for real sending)
  setTimeout(() => {
    btn.textContent = 'Message Sent!';
    msg.style.display = 'block';
    msg.textContent = "Thanks! I'll get back to you soon.";
    e.target.reset();
    setTimeout(() => {
      btn.textContent = 'Send Message';
      btn.disabled = false;
      msg.style.display = 'none';
    }, 4000);
  }, 1200);
}

// ===========================
// TYPING EFFECT IN CODE WINDOW
// ===========================
const codeLines = [
  '<span class="kw">SELECT</span> s.name, s.skill_level,',
  '       c.course_name',
  '<span class="kw">FROM</span>   students s',
  '<span class="kw">JOIN</span>   courses c',
  '       <span class="kw">ON</span> s.course_id = c.id',
  '<span class="kw">WHERE</span>  c.program = <span class="str">\'DADP\'</span>',
  '  <span class="kw">AND</span>  s.graduation_year',
  '         = <span class="kw">YEAR</span>(<span class="fn">NOW</span>())',
  '<span class="kw">ORDER BY</span> s.skill_level <span class="kw">DESC</span>',
];

// Code window is pre-rendered; this adds a subtle re-type on hero visibility
const codeBody = document.querySelector('.code-body code');
if (codeBody) {
  let lineIndex = 0;
  let charIndex = 0;
  let rawLines = [];

  // Strip HTML for typing, then re-insert HTML per line
  function typeLine() {
    if (lineIndex >= codeLines.length) {
      codeBody.innerHTML = codeLines.join('\n') + '\n<span class="cursor">|</span>';
      return;
    }
    rawLines.push(codeLines[lineIndex]);
    codeBody.innerHTML = rawLines.join('\n') + '\n<span class="cursor">|</span>';
    lineIndex++;
    setTimeout(typeLine, 120);
  }

  // Start typing after a short delay
  codeBody.innerHTML = '<span class="cursor">|</span>';
  setTimeout(typeLine, 800);
}

// ===========================
// SMOOTH SCROLL OFFSET
// ===========================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = 70;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});
