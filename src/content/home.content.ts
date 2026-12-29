import type { Dictionary } from 'intlayer'
import { t } from 'intlayer'

const content = {
  key: 'home',
  content: {
    title: t({
      en: 'Vespera Archive: outerwear for the last hour of light',
      ar: 'Vespera Archive: معاطف لآخر ساعة من الضوء',
    }),
    heroTitle: t({
      en: 'Outerwear for the last hour of light',
      ar: 'معاطف لآخر ساعة من الضوء',
    }),
    heroText: t({
      en: 'Heavy wool, waxed cotton and down, cut for cold evenings.',
      ar: 'صوف ثقيل وقطن مشمّع وريش، بقصّات لأمسيات البرد.',
    }),
    heroAlt: t({
      en: 'A model in the charcoal Compline Coat, in front of a stone wall in low evening sun',
      ar: 'عارضة ترتدي معطف كومبلين الفحمي أمام جدار حجري في ضوء الغروب',
    }),
    shopOuterwear: t({ en: 'Shop outerwear', ar: 'تسوّق المعاطف' }),
    seeTheRunway: t({ en: 'See the runway', ar: 'شاهد العرض' }),
    runwayTitle: t({
      en: 'Four coats, four weights',
      ar: 'أربعة معاطف، أربعة أوزان',
    }),
    runwayText: t({
      en: 'From a 620 g/m² wool that stands on its own to a parka you barely feel.',
      ar: 'من صوف 620 غ/م² يقف وحده إلى باركا تكاد لا تشعر بها.',
    }),
    looks: {
      compline: {
        name: t({ en: 'Compline Coat', ar: 'معطف كومبلين' }),
        fabric: t({ en: 'Double-faced wool', ar: 'صوف مزدوج الوجه' }),
        drape: t({ en: 'Holds its line', ar: 'يحافظ على خطّه' }),
      },
      limestone: {
        name: t({ en: 'Limestone Jacket', ar: 'جاكيت الحجر الجيري' }),
        fabric: t({ en: 'Boiled wool', ar: 'صوف مغلي' }),
        drape: t({ en: 'Soft', ar: 'ليّن' }),
      },
      dusk: {
        name: t({ en: 'Dusk Trench', ar: 'ترنش الغسق' }),
        fabric: t({ en: 'Waxed cotton', ar: 'قطن مشمّع' }),
        drape: t({ en: 'Crisp', ar: 'مشدود' }),
      },
      ember: {
        name: t({ en: 'Ember Parka', ar: 'باركا الجمر' }),
        fabric: t({ en: 'Down in matte nylon', ar: 'ريش داخل نايلون مطفي' }),
        drape: t({ en: 'Airy', ar: 'خفيف ومنفوش' }),
      },
    },
    collectionTitle: t({ en: 'The winter collection', ar: 'مجموعة الشتاء' }),
    shopTheCollection: t({ en: 'Shop the collection', ar: 'تسوّق المجموعة' }),
    storyText: t({
      en: 'A long, straight coat with a hidden front and an oxblood lining that shows only when you move.',
      ar: 'معطف طويل مستقيم بإغلاق مخفي وبطانة عنّابية لا تظهر إلا مع الحركة.',
    }),
    storyMadeOf: t({
      en: 'Wool 90%, cashmere 10%',
      ar: 'صوف 90%، كشمير 10%',
    }),
    storyCare: t({ en: 'Dry clean only', ar: 'تنظيف جاف فقط' }),
    storyAlt: t({
      en: 'The Compline Coat worn buttoned, one hand in the pocket',
      ar: 'معطف كومبلين مغلق الأزرار ويد العارضة في جيبه',
    }),
    seeTheCoat: t({ en: 'See the coat', ar: 'شاهد المعطف' }),
    lookupText: t({
      en: 'Use the order number from your confirmation email. You do not need an account.',
      ar: 'استخدم رقم الطلب من رسالة التأكيد. لا تحتاج إلى حساب.',
    }),
    findOrder: t({ en: 'Find order', ar: 'ابحث عن الطلب' }),
  },
} satisfies Dictionary

export default content
