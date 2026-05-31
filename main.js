window.addEventListener('load', () => {
  const loader = document.getElementById('loader');
  if (loader) loader.style.display = 'none';
});

function toggleMenu() {
  document.getElementById('navLinks').classList.toggle('active');
}

const hiddenElements = document.querySelectorAll('.hidden');

function revealOnScroll() {
  hiddenElements.forEach((el) => {
    const position = el.getBoundingClientRect().top;
    if (position < window.innerHeight - 100) {
      el.classList.add('show');
    }
  });
}

window.addEventListener('scroll', revealOnScroll);
revealOnScroll();

const topBtn = document.getElementById('topBtn');
window.addEventListener('scroll', () => {
  if (window.scrollY > 300) {
    topBtn.style.display = 'block';
  } else {
    topBtn.style.display = 'none';
  }
});

topBtn.addEventListener('click', () => {
  window.scrollTo({
    top: 0,
    behavior: 'smooth',
  });
});

function counter(id, start, end, speed) {
  const obj = document.getElementById(id);
  if (!obj) return;
  let current = start;
  const timer = setInterval(() => {
    current += 1;
    obj.textContent = current;
    if (current >= end) {
      clearInterval(timer);
    }
  }, speed);
}

let countersStarted = false;
const statsSection = document.querySelector('.stats');

if (statsSection) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && !countersStarted) {
          countersStarted = true;
          counter('num1', 0, 500, 5);
          counter('num2', 0, 25, 60);
          counter('num3', 0, 15, 80);
          observer.unobserve(statsSection);
        }
      });
    },
    { threshold: 0.4 }
  );
  observer.observe(statsSection);
}

const contactForm = document.querySelector('.contact form');
if (contactForm) {
  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const success = document.createElement('div');
    success.className = 'form-success';
    success.textContent = 'تم إرسال رسالتك بنجاح! سنتواصل معك قريبًا.';
    const existing = contactForm.querySelector('.form-success');
    if (existing) existing.remove();
    contactForm.appendChild(success);
    contactForm.reset();
  });
}
