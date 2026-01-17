export default function ({ app, route }) {
  // Ensure locale is determined from URL path on server side
  // This runs before any rendering to prevent language flash
  if (process.server && app.i18n && route) {
    const path = route.path;
    let targetLocale = 'en'; // default
    
    // Extract locale from path
    if (path.startsWith('/ar/') || path === '/ar') {
      targetLocale = 'ar';
    } else if (path.startsWith('/en/') || path === '/en' || path.startsWith('/en?')) {
      targetLocale = 'en';
    } else if (!path.startsWith('/ar') && !path.startsWith('/en')) {
      // Root path or other paths without locale prefix - default to English
      targetLocale = 'en';
    }
    
    // Set locale synchronously on server side
    if (app.i18n.locale !== targetLocale) {
      app.i18n.locale = targetLocale;
      if (app.i18n.setLocale) {
        app.i18n.setLocale(targetLocale);
      }
    }
  }
}

