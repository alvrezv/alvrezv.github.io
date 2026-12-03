document.addEventListener('DOMContentLoaded', () => {
  const tabs = document.querySelectorAll('.cat-tab');
  const sections = document.querySelectorAll('.menu-category');
  const tabsContainer = document.getElementById('categoryTabs');

  function setActiveTab(targetId) {
    tabs.forEach((tab) => {
      const isMatch = tab.dataset.target === targetId;
      tab.classList.toggle('active', isMatch);

      if (isMatch && tabsContainer) {
        const scrollLeft =
          tab.offsetLeft - tabsContainer.offsetWidth / 2 + tab.offsetWidth / 2;
        tabsContainer.scrollTo({
          left: scrollLeft,
          behavior: 'smooth',
        });
      }
    });
  }

  // Navegación suave y precisa al tocar cualquier categoría de la barra superior
  tabs.forEach((tab) => {
    tab.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = tab.dataset.target;
      const targetSection = document.getElementById(targetId);

      setActiveTab(targetId);

      if (targetSection) {
        const headerOffset = 132;
        const elementPosition = targetSection.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.scrollY - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth',
        });
      }
    });
  });

  // Actualizar botón dorado activo mientras el usuario baja por la carta
  const observerOptions = {
    root: null,
    rootMargin: '-140px 0px -65% 0px',
    threshold: 0,
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        setActiveTab(entry.target.id);
      }
    });
  }, observerOptions);

  sections.forEach((section) => observer.observe(section));

  // Modal de fotografía al tocar un plato
  const modal = document.getElementById('dishModal');
  const modalBackdrop = document.getElementById('modalBackdrop');
  const modalClose = document.getElementById('modalClose');
  const modalImg = document.getElementById('modalImg');
  const modalTitle = document.getElementById('modalTitle');
  const modalDesc = document.getElementById('modalDesc');
  const modalPrice = document.getElementById('modalPrice');

  function openDishModal(card) {
    const imgSrc = card.dataset.img;
    if (!imgSrc) return;

    const name = card.querySelector('.dish-name')?.textContent || '';
    const desc = card.querySelector('.dish-desc')?.textContent || '';
    const price = card.querySelector('.dish-price')?.textContent || '';

    modalImg.src = imgSrc;
    modalImg.alt = name;
    modalTitle.textContent = name;
    modalDesc.textContent = desc;
    modalDesc.style.display = desc ? 'block' : 'none';
    modalPrice.textContent = price;

    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeDishModal() {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('.dish-card[data-img]').forEach((card) => {
    card.addEventListener('click', () => openDishModal(card));
  });

  modalClose.addEventListener('click', closeDishModal);
  modalBackdrop.addEventListener('click', closeDishModal);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('open')) {
      closeDishModal();
    }
  });
});
