import type { Dictionary } from 'intlayer'
import { t } from 'intlayer'

const content = {
  key: 'help',
  content: {
    returns: t({ en: 'Returns', ar: 'الاسترجاع' }),
    exchanges: t({ en: 'Exchanges', ar: 'الاستبدال' }),
    returnsText: t({
      en: 'You have 14 days from delivery. Pieces must be unworn, with their tags on.',
      ar: 'لديك 14 يومًا من تاريخ الاستلام، بشرط أن تكون القطعة غير مستخدمة وبطاقاتها عليها.',
    }),
    stepOne: t({
      en: 'Find your order with its number and your email or mobile.',
      ar: 'ابحث عن طلبك برقمه وبريدك أو رقم موبايلك.',
    }),
    stepTwo: t({
      en: 'Choose the piece you want to return and a pickup day.',
      ar: 'اختر القطعة التي تريد إرجاعها ويوم الاستلام.',
    }),
    stepThree: t({
      en: 'Give the packed piece to the courier. We refund you after checking it.',
      ar: 'سلّم القطعة مغلّفة للمندوب، ونرد المبلغ بعد فحصها.',
    }),
    exchangesText: t({
      en: 'To change a size, return the first piece and place a new order. This way the new size is reserved for you at once.',
      ar: 'لتغيير المقاس، أرجع القطعة الأولى واطلب المقاس الجديد، وبذلك يُحجز لك فورًا.',
    }),
    sizeText: t({
      en: 'All sizes are in centimetres and measured on the garment. Compare them with a piece you already own.',
      ar: 'كل المقاسات بالسنتيمتر ومأخوذة من القطعة نفسها. قارنها بقطعة تملكها.',
    }),
    figureAlt: t({
      en: 'The Compline Coat laid flat, with lines that mark chest, shoulder, sleeve and length',
      ar: 'معطف كومبلين مفرودًا، وعليه خطوط تحدد الصدر والكتف والكم والطول',
    }),
    chest: t({ en: 'Chest', ar: 'الصدر' }),
    shoulder: t({ en: 'Shoulder', ar: 'الكتف' }),
    sleeve: t({ en: 'Sleeve', ar: 'الكم' }),
    length: t({ en: 'Length', ar: 'الطول' }),
    waist: t({ en: 'Waist', ar: 'الخصر' }),
    hip: t({ en: 'Hip', ar: 'الورك' }),
    rise: t({ en: 'Rise', ar: 'الحِجر' }),
    inseam: t({ en: 'Inseam', ar: 'طول الساق' }),
    chestHow: t({
      en: 'Underarm to underarm, then doubled',
      ar: 'من الإبط إلى الإبط، ثم يُضرب في 2',
    }),
    shoulderHow: t({
      en: 'Seam to seam across the back',
      ar: 'من الخياطة إلى الخياطة عبر الظهر',
    }),
    sleeveHow: t({
      en: 'Shoulder seam to cuff',
      ar: 'من خياطة الكتف إلى نهاية الكم',
    }),
    lengthHow: t({
      en: 'Bottom of the collar to the hem',
      ar: 'من أسفل الياقة إلى الذيل',
    }),
    trousersAndSkirts: t({ en: 'Trousers and skirts', ar: 'بناطيل وتنانير' }),
    notFoundTitle: t({
      en: 'This page is not here',
      ar: 'هذه الصفحة غير موجودة',
    }),
    notFoundText: t({
      en: 'The link may be old, or the piece may have left the collection.',
      ar: 'ربما الرابط قديم أو خرجت القطعة من المجموعة.',
    }),
    shopTheCollection: t({ en: 'Shop the collection', ar: 'تسوّق المجموعة' }),
    goHome: t({ en: 'Go to the home page', ar: 'اذهب إلى الرئيسية' }),
    limestone: t({ en: 'Limestone Jacket', ar: 'جاكيت الحجر الجيري' }),
    limestoneFabric: t({ en: 'Boiled wool', ar: 'صوف مغلي' }),
    halflight: t({ en: 'Halflight Knit', ar: 'تريكو نصف الضوء' }),
    halflightFabric: t({ en: 'Ribbed merino', ar: 'صوف ميرينو مضلّع' }),
  },
} satisfies Dictionary

export default content
