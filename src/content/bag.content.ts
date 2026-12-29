import type { Dictionary } from 'intlayer'
import { insert, t } from 'intlayer'

const content = {
  key: 'bag',
  content: {
    title: t({ en: 'Your bag', ar: 'حقيبتك' }),
    open: insert(
      t({ en: 'Bag, {{count}} in it', ar: 'الحقيبة، فيها {{count}}' }),
    ),
    remove: insert(t({ en: 'Remove {{name}}', ar: 'إزالة {{name}}' })),
    more: t({ en: 'One more', ar: 'زيادة واحدة' }),
    less: t({ en: 'One less', ar: 'تقليل واحدة' }),
    quantity: t({ en: 'Quantity', ar: 'الكمية' }),
    deliveryNote: t({
      en: 'Delivery is added at checkout.',
      ar: 'تُضاف رسوم التوصيل عند إتمام الطلب.',
    }),
    checkOut: t({ en: 'Check out', ar: 'إتمام الطلب' }),
    keepShopping: t({ en: 'Keep shopping', ar: 'متابعة التسوّق' }),
    emptyTitle: t({ en: 'Nothing here yet', ar: 'لا توجد قطع بعد' }),
    emptyText: t({
      en: 'Pieces you add stay here for you while you look around.',
      ar: 'القطع التي تضيفها تبقى هنا أثناء تصفّحك.',
    }),
    soldOut: t({
      en: 'Sold out. Remove it to check out.',
      ar: 'غير متوفر. أزله لإتمام الطلب.',
    }),
    onlyLeft: insert(
      t({
        en: 'Only {{count}} left. Lower the quantity.',
        ar: 'المتبقي {{count}} فقط. قلّل الكمية.',
      }),
    ),
    failed: t({
      en: 'Your bag did not load. Check your connection and try again.',
      ar: 'لم تُفتح حقيبتك. تأكد من الاتصال وحاول مرة أخرى.',
    }),
  },
} satisfies Dictionary

export default content
