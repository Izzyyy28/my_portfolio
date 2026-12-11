const images = [
  'img1.png',
  'img2.png',
  'img3.png',
  'img4.png',
  'img5.png',
  'img6.png',
  'canva.png',
  'lab5-Recovered.jpg',
  'graphic_design_xmas.png',
  'bridge.jpg'

    ];

    const track = document.getElementById('carouselTrack');
    const pagination = document.getElementById('pagination');
    const itemWidth = 330;
    let currentIndex = 3;

    function renderCarousel() {
  track.innerHTML = '';
  const imgElements = [];

  images.forEach((src, i) => {
    const img = document.createElement('img');
    img.src = src;
    if (i === currentIndex) img.classList.add('active');
    imgElements.push(img);
    track.appendChild(img);
  });

  
  Promise.all(imgElements.map(img => new Promise(resolve => {
    if (img.complete) resolve();
    else img.onload = resolve;
  }))).then(() => {
    const allWidths = Array.from(track.children).map(el => el.offsetWidth + 20); 
    const totalWidth = allWidths.reduce((sum, w) => sum + w, 0);
    track.style.width = totalWidth + 'px';

    const wrapperWidth = document.querySelector('.carousel-wrapper').offsetWidth;
    const centerOffset = wrapperWidth / 2 - (imgElements[currentIndex].offsetWidth / 2);

 
    let translateX = 0;
    for (let i = 0; i < currentIndex; i++) {
      translateX += allWidths[i];
    }

    track.style.transform = `translateX(${-translateX + centerOffset}px)`;
  });
}


function renderPagination() {
  pagination.innerHTML = '';
  images.forEach((_, i) => {
    const button = document.createElement('button');
    button.textContent = i + 1;
    if (i === currentIndex) {
      button.classList.add('active');
    }
    button.onclick = () => {
      currentIndex = i;
      renderCarousel();
    };
    pagination.appendChild(button);
  });
    };

    renderCarousel();
    renderPagination();

    
const overlay = document.getElementById('fullscreenOverlay');
const fullscreenImg = document.getElementById('fullscreenImage');
const prevFullscreen = document.getElementById('prevFullscreen');
const nextFullscreen = document.getElementById('nextFullscreen');

let fullscreenIndex = null;

track.addEventListener('click', (e) => {
  if (e.target.tagName === 'IMG') {
    fullscreenIndex = Array.from(track.children).indexOf(e.target);
    openFullscreen(fullscreenIndex);
  }
});

function openFullscreen(index) {
  fullscreenIndex = index;
  fullscreenImg.src = images[fullscreenIndex];
  overlay.classList.add('show');
}

function closeFullscreen() {
  overlay.classList.remove('show');
}

prevFullscreen.onclick = () => {
  fullscreenIndex = (fullscreenIndex - 1 + images.length) % images.length;
  openFullscreen(fullscreenIndex);
};

nextFullscreen.onclick = () => {
  fullscreenIndex = (fullscreenIndex + 1) % images.length;
  openFullscreen(fullscreenIndex);  
};

overlay.addEventListener('click', (e) => {
  if (e.target === overlay) {
    closeFullscreen();
  }
});

document.addEventListener('keydown', (e) => {
  if (!overlay.classList.contains('show')) return;

  if (e.key === 'ArrowLeft') prevFullscreen.click();
  else if (e.key === 'ArrowRight') nextFullscreen.click();
  else if (e.key === 'Escape') closeFullscreen();
});



// acvity
const activityToggle = document.getElementById('activity-toggle');
const activityCards = document.getElementById('activity-cards');

if (activityToggle && activityCards) {
  activityToggle.addEventListener('click', () => {
    const isVisible = activityCards.style.display === 'flex';
    activityCards.style.display = isVisible ? 'none' : 'flex';
    activityToggle.classList.toggle('rotated');
  });
}

const mobileMenu = document.querySelector('.menu-toggle');
const navMenu = document.querySelector('.nav-menu');

if (mobileMenu && navMenu) {
  mobileMenu.addEventListener('click', () => {
    mobileMenu.classList.toggle('active');
    navMenu.classList.toggle('active');
  });

  document.querySelectorAll('.nav-menu li a').forEach(link => {
    link.addEventListener('click', () => {
      mobileMenu.classList.remove('active');
      navMenu.classList.remove('active');
    });
  });
}

/* Portfolio category cards: reveal only the selected gallery when clicked. */
document.querySelectorAll('.portfolio-open').forEach(button => {
  button.addEventListener('click', () => {
    const targetId = button.getAttribute('data-panel');
    const target = document.getElementById(targetId);
    if (!target) return;

    document.querySelectorAll('.portfolio-detail').forEach(panel => {
      panel.hidden = panel !== target;
    });

    document.querySelectorAll('.portfolio-open').forEach(cardButton => {
      cardButton.setAttribute('aria-expanded', String(cardButton === button));
    });

    target.scrollIntoView({ behavior: 'smooth', block: 'start' });

    // The graphic carousel needs a visible width before its slides can be centered.
    if (targetId === 'graphic-panel' && typeof renderCarousel === 'function') {
      requestAnimationFrame(() => renderCarousel());
    }
  });
});

document.querySelectorAll('.portfolio-close').forEach(button => {
  button.addEventListener('click', () => {
    const panel = button.closest('.portfolio-detail');
    if (panel) panel.hidden = true;

    document.querySelectorAll('.portfolio-open').forEach(cardButton => {
      cardButton.setAttribute('aria-expanded', 'false');
    });
  });
});


/* About section reveal animation (respects reduced-motion preferences). */
(() => {
  const about = document.getElementById('about');
  if (!about) return;

  const revealItems = about.querySelectorAll(
    '.my-picture, .about-content > *, .about-detail-card, #certificate > div'
  );

  revealItems.forEach((item) => item.classList.add('about-reveal'));

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      !('IntersectionObserver' in window)) {
    revealItems.forEach((item) => item.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });

  revealItems.forEach((item) => observer.observe(item));
})();


/* Home hero typewriter: keep "Aspiring" static and animate only the profession */
(() => {
  const target = document.querySelector("#header .multiple-text");
  if (!target || target.dataset.typewriterReady === "true") return;

  target.dataset.typewriterReady = "true";
  const phrase = "Web Developer";
  let index = 0;
  let deleting = false;

  const type = () => {
    target.textContent = phrase.slice(0, index);

    if (!deleting && index < phrase.length) {
      index++;
      setTimeout(type, 105);
    } else if (!deleting) {
      deleting = true;
      setTimeout(type, 1500);
    } else if (index > 0) {
      index--;
      setTimeout(type, 55);
    } else {
      deleting = false;
      setTimeout(type, 350);
    }
  };

  type();
})();


/* Accessible interactive tabs for About: Skills, Experience, and Education */
(() => {
  const tabList = document.querySelector('#about .about-tab-list');
  if (!tabList || tabList.dataset.ready === 'true') return;
  const tabs = Array.from(tabList.querySelectorAll('[data-about-tab]'));
  const panels = tabs.map(tab => document.getElementById(tab.dataset.aboutTab)).filter(Boolean);
  if (!tabs.length || !panels.length) return;
  tabList.dataset.ready = 'true';

  const activateTab = (selectedTab, moveFocus = false) => {
    tabs.forEach(tab => {
      const selected = tab === selectedTab;
      tab.classList.toggle('active', selected);
      tab.setAttribute('aria-selected', String(selected));
      tab.tabIndex = selected ? 0 : -1;
      const panel = document.getElementById(tab.dataset.aboutTab);
      if (panel) panel.hidden = !selected;
    });
    if (moveFocus) selectedTab.focus();
  };

  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => activateTab(tab));
    tab.addEventListener('keydown', event => {
      let nextIndex = index;
      if (event.key === 'ArrowRight') nextIndex = (index + 1) % tabs.length;
      else if (event.key === 'ArrowLeft') nextIndex = (index - 1 + tabs.length) % tabs.length;
      else if (event.key === 'Home') nextIndex = 0;
      else if (event.key === 'End') nextIndex = tabs.length - 1;
      else return;
      event.preventDefault();
      activateTab(tabs[nextIndex], true);
    });
  });

  activateTab(tabs[0]);
})();
