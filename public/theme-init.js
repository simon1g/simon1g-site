(function () {
  const cookieTheme = document.cookie
    .split('; ')
    .find((cookie) => cookie.startsWith('theme='))
    ?.slice('theme='.length);
  const storedTheme = cookieTheme === 'light' || cookieTheme === 'dark'
    ? cookieTheme
    : localStorage.getItem('theme');
  const theme = storedTheme === 'light' ? 'light' : 'dark';
  const meta = document.getElementById('theme-color-meta');
  if (theme === 'light') {
    document.documentElement.setAttribute('data-theme', 'light');
    if (meta) meta.setAttribute('content', '#ffffff');
  } else {
    if (meta) meta.setAttribute('content', '#000000');
  }
})();
