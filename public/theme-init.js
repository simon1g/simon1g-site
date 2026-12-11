(function () {
  const theme = localStorage.getItem('theme') || 'dark';
  const meta = document.getElementById('theme-color-meta');
  if (theme === 'light') {
    document.documentElement.setAttribute('data-theme', 'light');
    if (meta) meta.setAttribute('content', '#ffffff');
  } else {
    if (meta) meta.setAttribute('content', '#000000');
  }
})();
