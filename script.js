// 1. Mobile menu: buksan/isara ang navbar sa phone
const menuBtn = document.getElementById('menuBtn');
const navLinks = document.getElementById('navLinks');

menuBtn.addEventListener('click', () => {
  const open = navLinks.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', open);
});

// Isara ang menu kapag may pinindot na link
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    menuBtn.setAttribute('aria-expanded', 'false');
  });
});

// Profile photo flip
const profilePhotoButton = document.querySelector('.profile-photo-button');
const profilePhoto = profilePhotoButton.querySelector('.profile-photo');

profilePhotoButton.addEventListener('click', () => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  profilePhoto.classList.remove('is-flipping');
  void profilePhoto.offsetWidth;
  profilePhoto.classList.add('is-flipping');
});

profilePhoto.addEventListener('animationend', (event) => {
  if (event.animationName === 'portrait-flip') {
    profilePhoto.classList.remove('is-flipping');
  }
});

// Project image preview (one image at a time)
const imagePreviewButtons = document.querySelectorAll('.image-preview-button');
const imagePreviewDialog = document.getElementById('imagePreviewDialog');
const imagePreviewDialogImage = document.getElementById('imagePreviewDialogImage');
const closeImagePreviewButton = imagePreviewDialog.querySelector('.image-dialog-close');

imagePreviewButtons.forEach(button => {
  button.addEventListener('click', () => {
    const image = button.querySelector('img');
    imagePreviewDialogImage.src = image.src;
    imagePreviewDialogImage.alt = image.alt;
    imagePreviewDialog.showModal();
  });
});

closeImagePreviewButton.addEventListener('click', () => {
  imagePreviewDialog.close();
});

imagePreviewDialog.addEventListener('click', (event) => {
  if (event.target === imagePreviewDialog) {
    imagePreviewDialog.close();
  }
});

// 2. Active link: i-highlight ang menu habang nag-i-scroll
const sections = document.querySelectorAll('main section[id]');
const links = navLinks.querySelectorAll('a');

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      links.forEach(a => {
        a.classList.toggle('active', a.getAttribute('href') === '#' + entry.target.id);
      });
    }
  });
}, { rootMargin: '-40% 0px -55% 0px' });

sections.forEach(section => observer.observe(section));

// 3. Contact form: nagpapadala ng message papunta sa email mo (Formspree)
const form = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');
const sendBtn = form.querySelector('button[type="submit"]');
const FORM_URL = 'https://formspree.io/f/xnpvbrnv';
let statusTimeout;

const showFormStatus = (message) => {
  clearTimeout(statusTimeout);
  formStatus.textContent = message;
  statusTimeout = setTimeout(() => {
    formStatus.textContent = '';
  }, 3000);
};

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  clearTimeout(statusTimeout);
  sendBtn.disabled = true;
  formStatus.textContent = 'Sending...';

  try {
    const res = await fetch(FORM_URL, {
      method: 'POST',
      body: new FormData(form),
      headers: { Accept: 'application/json' }
    });

    if (res.ok) {
      showFormStatus('Thank you! Your message has been sent.');
      form.reset();
    } else {
      throw new Error('Failed');
    }
  } catch (err) {
    showFormStatus('Something went wrong. Please try again later.');
  }

  sendBtn.disabled = false;
});

// 4. Awtomatikong taon sa footer
document.getElementById('year').textContent = new Date().getFullYear();