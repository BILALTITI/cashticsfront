import Cookies from 'js-cookie'

export default ({ app, router }) => {
  // حفظ اللغة في cookies عند تغييرها
  app.i18n.onLanguageSwitched = (oldLocale, newLocale) => {
    if (process.client) {
      Cookies.set('i18n_locale', newLocale, { 
        expires: 365, // يحفظ لمدة سنة
        sameSite: 'Lax',
        secure: process.env.NODE_ENV === 'production' // HTTPS فقط في الإنتاج
      })
    }
  }

  // حفظ اللغة الحالية في cookies عند تحميل التطبيق
  if (process.client) {
    // حفظ اللغة الحالية فوراً
    const currentLocale = app.i18n.locale
    Cookies.set('i18n_locale', currentLocale, { 
      expires: 365,
      sameSite: 'Lax',
      secure: process.env.NODE_ENV === 'production'
    })

    // قراءة اللغة من cookies عند تحميل التطبيق (بعد أن يكون i18n جاهز)
    app.$nextTick(() => {
      const savedLocale = Cookies.get('i18n_locale')
      if (savedLocale && (savedLocale === 'ar' || savedLocale === 'en')) {
        // تأكد من أن اللغة مختلفة قبل تغييرها
        if (app.i18n.locale !== savedLocale) {
          app.i18n.setLocale(savedLocale)
        }
      }
    })

    // حفظ اللغة عند الانتقال بين الصفحات
    if (router) {
      router.afterEach((to, from) => {
        const currentLocale = app.i18n.locale
        Cookies.set('i18n_locale', currentLocale, { 
          expires: 365,
          sameSite: 'Lax',
          secure: process.env.NODE_ENV === 'production'
        })
      })
    }
  }
}

