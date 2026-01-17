export default function ({ app, store }) {
  // Only run on client-side
  if (process.client) {
    // Restore language preference from localStorage on page load
    const savedLanguage = localStorage.getItem('preferredLanguage');
    
    if (savedLanguage && (savedLanguage === 'ar' || savedLanguage === 'en')) {
      // Set the locale if it's different from current
      if (app.i18n.locale !== savedLanguage) {
        app.i18n.setLocale(savedLanguage).then(() => {
          // If the URL doesn't match the saved language, update it
          const currentPath = app.router.currentRoute.path;
          const newPath = app.switchLocalePath(savedLanguage);
          
          // Only redirect if the path would be different
          // Don't redirect for static assets
          if (currentPath !== newPath && 
              !currentPath.startsWith('/_nuxt') && 
              !currentPath.startsWith('/static')) {
            app.router.replace(newPath);
          }
        });
      }
    } else {
      // If no saved language, ensure default (Arabic) is set
      if (app.i18n.locale !== 'ar') {
        app.i18n.setLocale('ar');
      }
    }
  }
}