(function () {
  const localTheme = localStorage.getItem('theme');
  const cookieTheme = document.cookie
    .split('; ')
    .find((cookie) => cookie.startsWith('theme='))
    ?.slice('theme='.length);
  const storedTheme = localTheme === 'light' || localTheme === 'dark'
    ? localTheme
    : cookieTheme;
  const theme = storedTheme === 'light' ? 'light' : 'dark';
  const meta = document.getElementById('theme-color-meta');
  if (theme === 'light') {
    document.documentElement.setAttribute('data-theme', 'light');
    if (meta) meta.setAttribute('content', '#ffffff');
  } else {
    if (meta) meta.setAttribute('content', '#000000');
  }
})();
