'use strict';

/* Mouse sparkles: desktop/fine pointers only. */
const sparkleLayer = document.getElementById('sparkle-layer');
const canUseSparkles = window.matchMedia('(pointer: fine)').matches
  && !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let lastSparkle = 0;

if (sparkleLayer && canUseSparkles) {
  document.addEventListener('pointermove', (event) => {
    const now = performance.now();
    if (now - lastSparkle < 45) return;
    lastSparkle = now;

    const sparkle = document.createElement('span');
    sparkle.className = 'sparkle';
    sparkle.textContent = Math.random() > 0.5 ? '✦' : '♡';
    sparkle.style.left = `${event.clientX + 8}px`;
    sparkle.style.top = `${event.clientY + 8}px`;
    sparkleLayer.appendChild(sparkle);

    window.setTimeout(() => sparkle.remove(), 700);
  }, { passive: true });
}

/* Carousel */
const carousel = document.getElementById('setCarousel');
const track = carousel?.querySelector('.carousel__track');
const slides = carousel ? [...carousel.querySelectorAll('.carousel__slide')] : [];
const prevButton = carousel?.querySelector('.carousel__arrow--prev');
const nextButton = carousel?.querySelector('.carousel__arrow--next');
const dotsContainer = document.querySelector('.carousel__dots');
const thumbsContainer = document.querySelector('.carousel__thumbs');
const viewport = carousel?.querySelector('.carousel__viewport');

let currentIndex = 0;

const normalizeIndex = (index) => {
  if (!slides.length) return 0;
  return (index + slides.length) % slides.length;
};

function renderCarousel(index, { focus = false } = {}) {
  if (!track || !slides.length) return;

  currentIndex = normalizeIndex(index);
  track.style.transform = `translateX(-${currentIndex * 100}%)`;

  slides.forEach((slide, i) => {
    const isActive = i === currentIndex;
    slide.classList.toggle('is-active', isActive);
    slide.setAttribute('aria-hidden', isActive ? 'false' : 'true');

    const imageButton = slide.querySelector('.carousel__image-button');
    if (imageButton instanceof HTMLButtonElement) {
      imageButton.tabIndex = isActive ? 0 : -1;
    }
  });

  [...(dotsContainer?.children ?? [])].forEach((dot, i) => {
    dot.classList.toggle('is-active', i === currentIndex);
    dot.setAttribute('aria-current', i === currentIndex ? 'true' : 'false');
  });

  [...(thumbsContainer?.children ?? [])].forEach((thumb, i) => {
    thumb.classList.toggle('is-active', i === currentIndex);
    thumb.setAttribute('aria-current', i === currentIndex ? 'true' : 'false');
  });

  if (focus) {
    slides[currentIndex]?.querySelector('.carousel__image-button')?.focus();
  }
}

function buildCarouselNavigation() {
  if (!slides.length) return;

  if (dotsContainer) {
    const fragment = document.createDocumentFragment();

    slides.forEach((slide, index) => {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.setAttribute('aria-label', `Ir al set ${index + 1}: ${slide.dataset.title ?? ''}`);
      dot.addEventListener('click', () => renderCarousel(index));
      fragment.appendChild(dot);
    });

    dotsContainer.replaceChildren(fragment);
  }

  if (thumbsContainer) {
    const fragment = document.createDocumentFragment();

    slides.forEach((slide, index) => {
      const thumb = document.createElement('button');
      thumb.type = 'button';
      thumb.setAttribute('aria-label', `Ver ${slide.dataset.title ?? `set ${index + 1}`}`);

      const sourceImage = slide.querySelector('img');
      if (sourceImage) {
        const image = sourceImage.cloneNode();
        image.loading = 'lazy';
        thumb.appendChild(image);
      }

      thumb.addEventListener('click', () => renderCarousel(index));
      fragment.appendChild(thumb);
    });

    thumbsContainer.replaceChildren(fragment);
  }

  renderCarousel(0);
}

prevButton?.addEventListener('click', () => renderCarousel(currentIndex - 1));
nextButton?.addEventListener('click', () => renderCarousel(currentIndex + 1));

let touchStartX = 0;
let touchDeltaX = 0;

viewport?.addEventListener('touchstart', (event) => {
  touchStartX = event.touches[0]?.clientX ?? 0;
  touchDeltaX = 0;
}, { passive: true });

viewport?.addEventListener('touchmove', (event) => {
  touchDeltaX = (event.touches[0]?.clientX ?? touchStartX) - touchStartX;
}, { passive: true });

viewport?.addEventListener('touchend', () => {
  if (Math.abs(touchDeltaX) < 45) return;
  renderCarousel(currentIndex + (touchDeltaX < 0 ? 1 : -1));
});

buildCarouselNavigation();

/* Lightbox + per-set store links */
const modal = document.getElementById('photoModal');
const modalImage = document.getElementById('modalImage');
const modalTitle = document.getElementById('modalTitle');
const modalDesc = document.getElementById('modalDesc');
const modalPatreon = document.getElementById('modalPatreon');
const modalShop = document.getElementById('modalShop');
const modalGumroad = document.getElementById('modalGumroad');
const modalPrev = document.getElementById('modalPrev');
const modalNext = document.getElementById('modalNext');
const closeModal = document.getElementById('closeModal');

let modalIndex = 0;

function configureStoreButton(button, url) {
  if (!(button instanceof HTMLAnchorElement)) return;

  const hasUrl = Boolean(url?.trim() && url !== '#');
  button.hidden = !hasUrl;

  if (hasUrl) button.href = url;
  else button.removeAttribute('href');
}

function updateModal(index) {
  if (!slides.length) return;

  modalIndex = normalizeIndex(index);
  const slide = slides[modalIndex];
  const image = slide.querySelector('img');

  if (modalImage instanceof HTMLImageElement && image instanceof HTMLImageElement) {
    modalImage.src = image.currentSrc || image.src;
    modalImage.alt = image.alt || slide.dataset.title || 'Cosplay set';
  }

  if (modalTitle) modalTitle.textContent = slide.dataset.title || 'Photo set';
  if (modalDesc) modalDesc.textContent = slide.dataset.desc || '';

  configureStoreButton(modalPatreon, slide.dataset.patreon);
  configureStoreButton(modalShop, slide.dataset.shop);
  configureStoreButton(modalGumroad, slide.dataset.gumroad);
}

function openModal(index) {
  if (!(modal instanceof HTMLDialogElement)) return;

  updateModal(index);
  modal.showModal();
  document.body.classList.add('modal-open');
  closeModal?.focus();
}

function hideModal() {
  if (!(modal instanceof HTMLDialogElement) || !modal.open) return;
  modal.close();
}

slides.forEach((slide, index) => {
  slide.querySelector('.carousel__image-button')?.addEventListener('click', () => openModal(index));
});

closeModal?.addEventListener('click', hideModal);
modalPrev?.addEventListener('click', () => updateModal(modalIndex - 1));
modalNext?.addEventListener('click', () => updateModal(modalIndex + 1));

modal?.addEventListener('click', (event) => {
  if (event.target === modal) hideModal();
});

modal?.addEventListener('close', () => {
  document.body.classList.remove('modal-open');
  renderCarousel(modalIndex);
  slides[modalIndex]?.querySelector('.carousel__image-button')?.focus();
});

document.addEventListener('keydown', (event) => {
  if (!(modal instanceof HTMLDialogElement) || !modal.open) return;

  if (event.key === 'ArrowLeft') updateModal(modalIndex - 1);
  if (event.key === 'ArrowRight') updateModal(modalIndex + 1);
});
