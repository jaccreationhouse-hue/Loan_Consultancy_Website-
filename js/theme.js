// Theme Management Logic
(function () {
  // Retrieve saved theme or check system preference
  const savedTheme = localStorage.getItem('theme');
  const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  
  const currentTheme = savedTheme ? savedTheme : (systemPrefersDark ? 'dark' : 'light');
  
  // Set theme attribute on document element immediately to prevent flash
  document.documentElement.setAttribute('data-theme', currentTheme);
})();

// Wait for DOM to load to attach toggle button event handlers
document.addEventListener('DOMContentLoaded', () => {
  const themeToggleBtn = document.getElementById('themeToggleBtn');
  if (!themeToggleBtn) return;

  // Function to update toggle icon
  function updateToggleIcon(theme) {
    const icon = themeToggleBtn.querySelector('i');
    if (!icon) return;
    
    if (theme === 'dark') {
      icon.className = 'fas fa-sun'; // Sun icon for light mode (action to toggle back to light)
      themeToggleBtn.setAttribute('aria-label', 'Switch to Light Mode');
    } else {
      icon.className = 'fas fa-moon'; // Moon icon for dark mode (action to toggle to dark)
      themeToggleBtn.setAttribute('aria-label', 'Switch to Dark Mode');
    }
  }

  // Set initial icon state
  const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
  updateToggleIcon(currentTheme);

  // Toggle button click listener
  themeToggleBtn.addEventListener('click', () => {
    const activeTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = activeTheme === 'dark' ? 'light' : 'dark';
    
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateToggleIcon(newTheme);
  });
});
