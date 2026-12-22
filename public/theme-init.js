(function () {
  function migratePreferenceCookie(name, isValid) {
    const cookie = document.cookie
      .split('; ')
      .find((entry) => entry.startsWith(`${name}=`));
    if (cookie) {
      const value = cookie.slice(name.length + 1);
      try {
        if (localStorage.getItem(name) === null && isValid(value)) {
          localStorage.setItem(name, value);
        }
      } catch {
        // Storage can be unavailable in restricted browser contexts.
      }
      document.cookie = `${name}=; Max-Age=0; Path=/; SameSite=Lax`;
    }
  }

  migratePreferenceCookie('theme', (value) => value === 'light' || value === 'dark');
  migratePreferenceCookie('i18nextLng', (value) => value === 'en' || value === 'pl');

  let localTheme;
  try {
    localTheme = localStorage.getItem('theme');
  } catch {
    // Use the default theme when storage is unavailable.
  }
  const theme = localTheme === 'light' ? 'light' : 'dark';
  const meta = document.getElementById('theme-color-meta');
  if (theme === 'light') {
    document.documentElement.setAttribute('data-theme', 'light');
    if (meta) meta.setAttribute('content', '#ffffff');
  } else {
    if (meta) meta.setAttribute('content', '#000000');
  }
})();
