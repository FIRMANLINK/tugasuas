document.addEventListener('DOMContentLoaded', () => {

  /* =================================================
     NAVBAR
  ================================================= */
  const navbar = document.querySelector('.air-navbar');
  const links = document.querySelectorAll('.nav-link');
  const indicator = document.querySelector('.nav-indicator');
  const menu = document.querySelector('.nav-menu');
  const toggle = document.querySelector('.nav-toggle');

  if (navbar) {
    window.addEventListener('scroll', () => {
      navbar.classList.toggle('scrolled', window.scrollY > 20);
    });
  }

  if (links.length && indicator) {
    function moveIndicator(el) {
      indicator.style.width = el.offsetWidth + 'px';
      indicator.style.left = el.offsetLeft + 'px';
    }

    links.forEach(link => {
      link.addEventListener('click', () => {
        document.querySelector('.nav-link.active')?.classList.remove('active');
        link.classList.add('active');
        moveIndicator(link);
      });
    });

    const active = document.querySelector('.nav-link.active');
    if (active) moveIndicator(active);
  }

  if (toggle && menu) {
    toggle.addEventListener('click', () => {
      menu.classList.toggle('active');
    });
  }

















  /* ===========
  ======================================
     HOME HERO SLIDER
  ================================================= */
  const slides = document.querySelectorAll('.slide');
  const dots = document.querySelectorAll('#hero-dots .dot');

  if (slides.length && dots.length) {
    let currentSlide = 0;

    function showSlide(index) {
      slides.forEach((slide, i) => {
        slide.classList.toggle('active', i === index);
        dots[i]?.classList.toggle('active', i === index);
      });
    }

    function nextSlide() {
      currentSlide = (currentSlide + 1) % slides.length;
      showSlide(currentSlide);
    }

    dots.forEach((dot, index) => {
      dot.addEventListener('click', () => {
        currentSlide = index;
        showSlide(currentSlide);
      });
    });

    setInterval(nextSlide, 5000);
  }













  /* =================================================
     CITY MODAL (TICKET SEARCH)
  ================================================= */
  const cityModal = document.getElementById('umb-city-modal');
  const cityTriggers = document.querySelectorAll('.umb-city-trigger');
  const cityButtons = document.querySelectorAll('.umb-city-list button');
  const closeCity = document.querySelector('.umb-close');

  let activeCityInput = null;

  if (cityModal && cityTriggers.length) {
    cityTriggers.forEach(trigger => {
      trigger.addEventListener('click', () => {
        const target = trigger.dataset.target;
        activeCityInput = document.getElementById(`umb-${target}`);
        if (activeCityInput) cityModal.style.display = 'flex';
      });
    });
  }

  if (cityButtons.length) {
    cityButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        if (activeCityInput) activeCityInput.value = btn.textContent;
        if (cityModal) cityModal.style.display = 'none';
      });
    });
  }

  if (closeCity && cityModal) {
    closeCity.addEventListener('click', () => {
      cityModal.style.display = 'none';
    });

    cityModal.addEventListener('click', e => {
      if (e.target === cityModal) cityModal.style.display = 'none';
    });
  }









  /* =================================================
     SEARCH BUTTON
  ================================================= */
  const searchBtn = document.querySelector('.umb-search-btn');
  if (searchBtn) {
    searchBtn.addEventListener('click', () => {
      window.location.href = 'search.html';
    });
  }















  /* =================================================
     ADS SLIDER (AUTO 2 DETIK + MANUAL + SWIPE)
  ================================================= */
  const adsTrack = document.querySelector('.umb-ads-track');
  const adsSlides = document.querySelectorAll('.umb-ads-item');
  const adsPrev = document.querySelector('.umb-ads-btn.prev');
  const adsNext = document.querySelector('.umb-ads-btn.next');

  if (adsTrack && adsSlides.length) {
    let adsIndex = 0;
    let adsInterval;
    let startX = 0;

    function updateAds() {
      const slideWidth = adsSlides[0].offsetWidth;
      adsTrack.style.transform = `translateX(-${adsIndex * slideWidth}px)`;
    }

    function nextAds() {
      adsIndex = (adsIndex + 1) % adsSlides.length;
      updateAds();
    }

    function prevAds() {
      adsIndex = (adsIndex - 1 + adsSlides.length) % adsSlides.length;
      updateAds();
    }

    function startAutoAds() {
      adsInterval = setInterval(nextAds, 2000);
    }

    function stopAutoAds() {
      clearInterval(adsInterval);
    }

    if (adsNext) {
      adsNext.addEventListener('click', () => {
        stopAutoAds();
        nextAds();
        startAutoAds();
      });
    }

    if (adsPrev) {
      adsPrev.addEventListener('click', () => {
        stopAutoAds();
        prevAds();
        startAutoAds();
      });
    }

    /* SWIPE MOBILE */
    adsTrack.addEventListener('touchstart', e => {
      startX = e.touches[0].clientX;
      stopAutoAds();
    });

    adsTrack.addEventListener('touchend', e => {
      const endX = e.changedTouches[0].clientX;
      if (startX - endX > 50) nextAds();
      if (endX - startX > 50) prevAds();
      startAutoAds();
    });

    window.addEventListener('resize', updateAds);

    startAutoAds();
  }

});














  