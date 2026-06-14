/* ==========================================================================
   1. LIGHT & DARK THEME SWITCHER
   ========================================================================== */
window.initTheme = function() {
  const themeToggleBtn = document.getElementById('theme-toggle');
  if (!themeToggleBtn) return;
  
  const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)');

  // Determine starting theme
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme === 'dark' || (!savedTheme && systemPrefersDark.matches)) {
    document.documentElement.classList.add('dark');
  } else {
    document.documentElement.classList.remove('dark');
  }

  // Toggle Theme Handler
  themeToggleBtn.addEventListener('click', () => {
    document.documentElement.classList.toggle('dark');
    const isDark = document.documentElement.classList.contains('dark');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
  });
};
