import type { Dictionary } from 'intlayer'
import { insert, plural, t } from 'intlayer'

const content = {
  key: 'common',
  content: {
    siteDescription: t({
      en: 'Heavy wool, waxed cotton and down, cut for cold evenings.',
      ar: 'صوف ثقيل وقطن مشمّع وريش، بقصّات لأمسيات البرد.',
    }),
    skip: t({ en: 'Skip to the content', ar: 'انتقل إلى المحتوى' }),
    nav: t({ en: 'Main', ar: 'الرئيسية' }),
    menu: t({ en: 'Menu', ar: 'القائمة' }),
    close: t({ en: 'Close', ar: 'إغلاق' }),
    search: t({ en: 'Search', ar: 'بحث' }),
    theme: t({ en: 'Theme', ar: 'المظهر' }),
    themeSwitch: t({
      en: 'Switch between light and dark',
      ar: 'التبديل بين الفاتح والداكن',
    }),
    otherLanguage: t({ en: 'العربية', ar: 'English' }),
    home: t({ en: 'Vespera Archive, home', ar: 'Vespera Archive، الرئيسية' }),
    help: t({ en: 'Help', ar: 'المساعدة' }),
    shop: t({ en: 'Shop', ar: 'تسوّق' }),
    account: {
      title: t({ en: 'Account', ar: 'الحساب' }),
      pages: t({ en: 'Account pages', ar: 'صفحات الحساب' }),
      signIn: t({ en: 'Sign in', ar: 'تسجيل الدخول' }),
      create: t({ en: 'Create an account', ar: 'إنشاء حساب' }),
      orders: t({ en: 'Your orders', ar: 'طلباتك' }),
      details: t({ en: 'Account details', ar: 'بيانات الحساب' }),
      signOut: t({ en: 'Sign out', ar: 'تسجيل الخروج' }),
      signedInAs: insert(
        t({
          en: 'Account, signed in as {{name}}',
          ar: 'الحساب، مسجّل الدخول باسم {{name}}',
        }),
      ),
    },
    findAnOrder: t({ en: 'Find an order', ar: 'تتبّع طلبك' }),
    deliveryAndReturns: t({
      en: 'Delivery and returns',
      ar: 'التوصيل والاسترجاع',
    }),
    sizeGuide: t({ en: 'Size guide', ar: 'دليل المقاسات' }),
    categories: {
      outerwear: t({ en: 'Outerwear', ar: 'معاطف وجاكيتات' }),
      knitwear: t({ en: 'Knitwear', ar: 'تريكو' }),
      tailoring: t({ en: 'Tailoring', ar: 'تفصيل' }),
    },
    dyes: {
      charcoal: t({ en: 'Charcoal', ar: 'فحمي' }),
      olive: t({ en: 'Olive', ar: 'زيتي' }),
      oxblood: t({ en: 'Oxblood', ar: 'عنّابي' }),
      bone: t({ en: 'Bone', ar: 'عظمي' }),
      ash: t({ en: 'Ash', ar: 'رمادي' }),
    },
    weight: t({ en: 'Weight', ar: 'الوزن' }),
    drape: t({ en: 'Drape', ar: 'الانسدال' }),
    gsm: insert(t({ en: '{{value}} g/m²', ar: '{{value}} غ/م²' })),
    size: t({ en: 'Size', ar: 'المقاس' }),
    colour: t({ en: 'Colour', ar: 'اللون' }),
    sizeOf: insert(t({ en: 'Size {{size}}', ar: 'مقاس {{size}}' })),
    colourAndSize: insert(
      t({ en: '{{colour}}, size {{size}}', ar: '{{colour}}، مقاس {{size}}' }),
    ),
    soldOut: t({ en: 'sold out', ar: 'غير متوفر' }),
    subtotal: t({ en: 'Subtotal', ar: 'المجموع الفرعي' }),
    delivery: t({ en: 'Delivery', ar: 'التوصيل' }),
    total: t({ en: 'Total', ar: 'الإجمالي' }),
    pieces: t({
      en: plural({ one: '{{count}} piece', other: '{{count}} pieces' }),
      ar: plural({
        zero: 'لا توجد قطع',
        one: 'قطعة واحدة',
        two: 'قطعتان',
        few: '{{count}} قطع',
        many: '{{count}} قطعة',
        other: '{{count}} قطعة',
      }),
    }),
    errors: {
      required: t({ en: 'Fill in this field.', ar: 'املأ هذا الحقل.' }),
      email: t({
        en: 'Enter an email address, like name@example.com.',
        ar: 'اكتب بريدًا إلكترونيًا مثل name@example.com.',
      }),
      mobile: t({
        en: 'Enter an Egyptian mobile number with 11 digits.',
        ar: 'اكتب رقم موبايل مصريًا من 11 رقمًا.',
      }),
      orderNumber: t({
        en: 'An order number looks like VA-20417.',
        ar: 'رقم الطلب يشبه VA-20417.',
      }),
      express: t({
        en: 'Express delivery covers Cairo and Giza only.',
        ar: 'التوصيل السريع متاح في القاهرة والجيزة فقط.',
      }),
      password: t({
        en: 'Use at least 8 characters.',
        ar: 'استخدم 8 أحرف على الأقل.',
      }),
      server: t({
        en: 'Something went wrong on our side. Try again.',
        ar: 'حدث خطأ من جانبنا. حاول مرة أخرى.',
      }),
    },
    errorTitle: t({ en: 'This page did not load', ar: 'لم تُفتح الصفحة' }),
    tryAgain: t({ en: 'Try again', ar: 'حاول مرة أخرى' }),
  },
} satisfies Dictionary

export default content
