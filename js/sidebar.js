document.addEventListener('DOMContentLoaded', function () {
  const sidebarWrapper = document.getElementById('sidebar-wrapper');
  const sidebar = document.getElementById('sidebar');
  const toggleBtn = document.getElementById('sidebar-toggle');
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileOverlay = document.getElementById('mobile-overlay');

  // Desktop Toggle button click
  if (toggleBtn && sidebarWrapper && sidebar) {
    toggleBtn.addEventListener('click', function (e) {
      e.preventDefault();
      const isNowCollapsed = sidebarWrapper.classList.toggle('collapsed');
      sidebar.classList.toggle('collapsed', isNowCollapsed);
      localStorage.setItem('sidebarCollapsed', isNowCollapsed ? 'true' : 'false');
    });
  }

  // Mobile Menu Toggle
  function toggleMobileMenu() {
    if (!sidebar) return;
    const isOpen = sidebar.classList.toggle('mobile-open');
    if (mobileOverlay) mobileOverlay.classList.toggle('active', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  }

  if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', function(e) {
      e.preventDefault();
      toggleMobileMenu();
    });
  }

  if (mobileOverlay) {
    mobileOverlay.addEventListener('click', toggleMobileMenu);
  }

  // Auto close mobile drawer when clicking nav links
  if (sidebar) {
    const navLinks = sidebar.querySelectorAll('nav a');
    navLinks.forEach(link => {
      link.addEventListener('click', function() {
        if (window.innerWidth <= 768 && sidebar.classList.contains('mobile-open')) {
          toggleMobileMenu();
        }
      });
    });
  }
});
