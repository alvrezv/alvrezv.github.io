document.addEventListener('DOMContentLoaded', () => {
  const tabs = document.querySelectorAll('.cat-tab');
  const sections = document.querySelectorAll('.menu-category');
  const tabsContainer = document.getElementById('categoryTabs');

  // Función para activar visualmente la pestaña y centrarla en móvil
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

  // Marcar pestaña al hacer clic
  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      setActiveTab(tab.dataset.target);
    });
  });

  // Detectar automáticamente qué categoría está viendo el cliente al bajar
  const observerOptions = {
    root: null,
    rootMargin: '-25% 0px -65% 0px',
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
});
