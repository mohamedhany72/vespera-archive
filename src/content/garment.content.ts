import type { Dictionary } from 'intlayer'
import { insert, t } from 'intlayer'

const content = {
  key: 'garment',
  content: {
    colourIs: insert(t({ en: 'Colour: {{colour}}', ar: 'اللون: {{colour}}' })),
    sizeIs: insert(t({ en: 'Size: {{size}}', ar: 'المقاس: {{size}}' })),
    sizeIsGone: insert(
      t({
        en: 'Size: {{size}}, sold out',
        ar: 'المقاس: {{size}}، غير متوفر',
      }),
    ),
    addToBag: t({ en: 'Add to bag', ar: 'أضف إلى الحقيبة' }),
    chooseSize: t({
      en: 'Choose a size first.',
      ar: 'اختر المقاس أولًا.',
    }),
    promise: t({
      en: 'Delivered in 2 to 4 working days. Returns are open for 14 days.',
      ar: 'التوصيل خلال 2 إلى 4 أيام عمل، والاسترجاع متاح لمدة 14 يومًا.',
    }),
    laidFlat: t({ en: 'Laid flat', ar: 'مفرود على سطح' }),
    worn: t({ en: 'Worn in size M', ar: 'مقاس M على العارضة' }),
    laidFlatAlt: insert(
      t({ en: '{{name}}, laid flat', ar: '{{name}} مفرودًا على سطح' }),
    ),
    wornAlt: insert(t({ en: '{{name}}, worn', ar: '{{name}} على العارضة' })),
    unit: t({ en: 'Unit', ar: 'الوحدة' }),
    cm: t({ en: 'cm', ar: 'سم' }),
    inch: t({ en: 'in', ar: 'بوصة' }),
    pickARow: t({
      en: 'Measured on the garment. Pick a row to choose that size.',
      ar: 'القياسات على القطعة نفسها. اختر صفًا لتحديد المقاس.',
    }),
    madeOf: t({ en: 'Made of', ar: 'الخامة' }),
    care: t({ en: 'Care', ar: 'العناية' }),
    waitlistTitle: insert(
      t({
        en: 'Size {{size}} is sold out',
        ar: 'مقاس {{size}} غير متوفر حاليًا',
      }),
    ),
    waitlistText: t({
      en: 'Leave your email and we will write once, when it is back.',
      ar: 'اترك بريدك وسنراسلك مرة واحدة عند توفّره.',
    }),
    email: t({ en: 'Email', ar: 'البريد الإلكتروني' }),
    waitlistSubmit: t({
      en: 'Tell me when it is back',
      ar: 'أخبرني عند توفّره',
    }),
    joinedTitle: insert(
      t({
        en: 'You are on the list for size {{size}}',
        ar: 'أنت على قائمة انتظار مقاس {{size}}',
      }),
    ),
    joinedText: insert(
      t({
        en: 'We will write to {{email}} when it is back.',
        ar: 'سنراسلك على {{email}} عند توفّره.',
      }),
    ),
    leaveTheList: t({ en: 'Leave the list', ar: 'الخروج من القائمة' }),
    backInStock: t({
      en: 'This size just came back. Reload the page to add it.',
      ar: 'عاد هذا المقاس للتو. أعد تحميل الصفحة لإضافته.',
    }),
  },
} satisfies Dictionary

export default content
