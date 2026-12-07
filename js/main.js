/**
 * Main Interactive Logic for Faheel Butt Portfolio
 */

document.addEventListener('DOMContentLoaded', () => {
  initNavbarScroll();
  initDynamicData();
  initLightbox();
  initVideoModal();
  initBackgroundVideo();
  initScrollAnimations();
});

/* ----------------------------------------------------
   1. Navbar Scroll Effect
---------------------------------------------------- */
function initNavbarScroll() {
  const header = document.querySelector('.site-header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  const mobileBtn = document.querySelector('.mobile-menu-btn');
  const navLinks = document.querySelector('.nav-links');
  if (mobileBtn && navLinks) {
    mobileBtn.addEventListener('click', () => {
      if (navLinks.style.display === 'flex') {
        navLinks.style.display = 'none';
      } else {
        navLinks.style.display = 'flex';
        navLinks.style.flexDirection = 'column';
        navLinks.style.position = 'absolute';
        navLinks.style.top = '100%';
        navLinks.style.left = '0';
        navLinks.style.width = '100%';
        navLinks.style.background = '#0a0a0a';
        navLinks.style.padding = '20px';
        navLinks.style.borderBottom = '1px solid #222';
      }
    });
  }
}

/* ----------------------------------------------------
   2. Populate Dynamic Data from data.js
---------------------------------------------------- */
function initDynamicData() {
  if (typeof PORTFOLIO_DATA === 'undefined') return;

  const { profile, photography, videography } = PORTFOLIO_DATA;

  // Profile details
  const bioDesc = document.getElementById('bio-desc');
  if (bioDesc) bioDesc.textContent = profile.about;

  // Contact links
  const contactPhone = document.getElementById('contact-phone');
  const contactEmail = document.getElementById('contact-email');
  const contactLoc = document.getElementById('contact-loc');
  
  if (contactPhone) {
    contactPhone.textContent = profile.contact.phone;
    contactPhone.href = `tel:${profile.contact.phone.replace(/\s+/g, '')}`;
  }
  if (contactEmail) {
    contactEmail.textContent = profile.contact.email;
    contactEmail.href = `mailto:${profile.contact.email}`;
  }
  if (contactLoc) {
    contactLoc.textContent = profile.contact.location;
  }
}

/* ----------------------------------------------------
   3. Interactive Lightbox for Photos
---------------------------------------------------- */
let currentLightboxIndex = 0;
let lightboxItems = [];

function initLightbox() {
  const modal = document.getElementById('image-lightbox');
  const modalImg = document.getElementById('lightbox-img');
  const modalCap = document.getElementById('lightbox-cap');
  const closeBtn = document.getElementById('lightbox-close');

  if (!modal || !modalImg) return;

  // Collect all clickable photo elements
  const photoTriggers = document.querySelectorAll('[data-lightbox-src]');
  lightboxItems = Array.from(photoTriggers);

  photoTriggers.forEach((el, index) => {
    el.addEventListener('click', () => {
      const src = el.getAttribute('data-lightbox-src') || el.querySelector('img')?.src;
      const title = el.getAttribute('data-caption') || el.querySelector('img')?.alt || 'Cinematography Shot';
      
      currentLightboxIndex = index;
      modalImg.src = src;
      if (modalCap) modalCap.textContent = title;
      
      modal.classList.add('active');
      document.body.style.overflow = 'hidden';
    });
  });

  const closeModal = () => {
    modal.classList.remove('active');
    document.body.style.overflow = '';
  };

  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (!modal.classList.contains('active')) return;
    if (e.key === 'Escape') closeModal();
    if (e.key === 'ArrowRight') navigateLightbox(1);
    if (e.key === 'ArrowLeft') navigateLightbox(-1);
  });
}

function navigateLightbox(dir) {
  if (lightboxItems.length === 0) return;
  currentLightboxIndex = (currentLightboxIndex + dir + lightboxItems.length) % lightboxItems.length;
  const target = lightboxItems[currentLightboxIndex];
  const src = target.getAttribute('data-lightbox-src') || target.querySelector('img')?.src;
  const title = target.getAttribute('data-caption') || target.querySelector('img')?.alt || 'Cinematography Shot';
  
  const modalImg = document.getElementById('lightbox-img');
  const modalCap = document.getElementById('lightbox-cap');
  if (modalImg) modalImg.src = src;
  if (modalCap) modalCap.textContent = title;
}

/* ----------------------------------------------------
   4. Interactive Video Player Modal
---------------------------------------------------- */
function initVideoModal() {
  const modal = document.getElementById('video-modal');
  const container = document.getElementById('video-container-box');
  const closeBtn = document.getElementById('video-modal-close');

  if (!modal || !container) return;

  const videoTriggers = document.querySelectorAll('[data-video-url]');

  videoTriggers.forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const videoUrl = trigger.getAttribute('data-video-url');
      const isReel = trigger.getAttribute('data-is-reel') === 'true';

      if (!videoUrl) return;

      if (isReel) {
        container.classList.add('vertical-reel');
      } else {
        container.classList.remove('vertical-reel');
      }

      // Check if video is YouTube/Vimeo embed or standard MP4
      if (videoUrl.includes('youtube.com') || videoUrl.includes('youtu.be') || videoUrl.includes('vimeo.com')) {
        let embedUrl = videoUrl;
        if (videoUrl.includes('watch?v=')) {
          embedUrl = videoUrl.replace('watch?v=', 'embed/') + '?autoplay=1';
        }
        container.innerHTML = `<iframe src="${embedUrl}" allow="autoplay; fullscreen" allowfullscreen></iframe>`;
      } else {
        container.innerHTML = `
          <video controls autoplay playsinline style="width:100%; height:100%;">
            <source src="${encodeURI(videoUrl)}" type="video/mp4">
            Your browser does not support the video tag.
          </video>
        `;
      }

      modal.classList.add('active');
      document.body.style.overflow = 'hidden';
    });
  });

  const closeVideo = () => {
    modal.classList.remove('active');
    container.innerHTML = '';
    document.body.style.overflow = '';
  };

  if (closeBtn) closeBtn.addEventListener('click', closeVideo);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeVideo();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('active')) {
      closeVideo();
    }
  });
}

/* ----------------------------------------------------
   5. Smooth Scroll Reveals
---------------------------------------------------- */
function initScrollAnimations() {
  const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.12
  };

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        obs.unobserve(entry.target);
      }
    });
  }, observerOptions);

  const animatedElements = document.querySelectorAll(
    '.sub-category-block, .profile-grid, .video-hero-banner, .widescreen-video-grid, .reels-vertical-grid, .contact-layout-grid'
  );

  animatedElements.forEach((el) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1), transform 0.8s cubic-bezier(0.16, 1, 0.3, 1)';
    observer.observe(el);
  });
}

/* ----------------------------------------------------
   6. Auto Play / Pause Background Banner Video on Scroll
---------------------------------------------------- */
function initBackgroundVideo() {
  const bgVideos = document.querySelectorAll('.bg-banner-video');
  if (!bgVideos.length) return;

  const videoObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      const video = entry.target;
      if (entry.isIntersecting) {
        const playPromise = video.play();
        if (playPromise !== undefined) {
          playPromise.catch(() => {
            // Autoplay policy fallback: already muted
          });
        }
      } else {
        video.pause();
      }
    });
  }, { threshold: 0.15 });

  bgVideos.forEach((v) => videoObserver.observe(v));
}

