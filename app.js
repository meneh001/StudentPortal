// Theme toggle with persistence
(function initTheme() {
  const saved = localStorage.getItem('theme');
  if (saved === 'dark') document.body.classList.replace('theme-light', 'theme-dark');
  const toggles = [document.getElementById('toggleTheme'), document.getElementById('toggleTheme2')].filter(Boolean);
  toggles.forEach(btn => btn.addEventListener('click', () => {
    const isDark = document.body.classList.contains('theme-dark');
    document.body.classList.toggle('theme-dark', !isDark);
    document.body.classList.toggle('theme-light', isDark);
    localStorage.setItem('theme', !isDark ? 'dark' : 'light');
  }));
})();

// Sidebar hamburger toggle
(function initSidebarToggle() {
  const sidebar = document.querySelector('.sidebar');
  const burger = document.querySelector('.hamburger');
  if (!sidebar || !burger) return;
  burger.addEventListener('click', () => sidebar.classList.toggle('open'));
})();

// Submenu toggle
(function initSubmenus() {
  document.querySelectorAll('.has-sub').forEach(item => {
    item.addEventListener('click', (e) => {
      if (e.target.closest('.submenu')) return;
      item.classList.toggle('open');
    });
  });
})();

// Strict single-section visibility and breadcrumbs
(function initSections() {
  const sections = document.querySelectorAll('.section');
  const menuItems = document.querySelectorAll('.menu-item, .submenu-item');
  const crumb = document.getElementById('crumb');

  function showSection(id, itemLabel) {
    sections.forEach(s => s.classList.remove('active'));
    const target = document.getElementById(id);
    if (target) target.classList.add('active');
    document.querySelectorAll('.menu-item, .submenu-item').forEach(m => m.classList.remove('active'));
    const targetMenu = [...menuItems].find(mi => mi.getAttribute('data-section') === id);
    if (targetMenu) targetMenu.classList.add('active');
    if (crumb) crumb.textContent = itemLabel || id;
  }

  menuItems.forEach(mi => {
    mi.addEventListener('click', (e) => {
      e.stopPropagation();
      const id = mi.getAttribute('data-section');
      if (!id) return;
      const label = mi.textContent.trim();
      showSection(id, label);
    });
  });

  // Ensure only one section is active on load
  const firstActive = document.querySelector('.section.active');
  if (firstActive) showSection(firstActive.id, document.querySelector('.menu-item.active, .submenu-item.active')?.textContent?.trim());
})();
