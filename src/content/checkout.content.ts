import type { Dictionary } from 'intlayer'
import { insert, t } from 'intlayer'

const content = {
  key: 'checkout',
  content: {
    title: t({ en: 'Checkout', ar: 'إتمام الطلب' }),
    contact: t({ en: 'Contact', ar: 'بيانات التواصل' }),
    email: t({ en: 'Email', ar: 'البريد الإلكتروني' }),
    mobile: t({ en: 'Mobile', ar: 'الموبايل' }),
    address: t({ en: 'Address', ar: 'العنوان' }),
    fullName: t({ en: 'Full name', ar: 'الاسم بالكامل' }),
    governorate: t({ en: 'Governorate', ar: 'المحافظة' }),
    chooseGovernorate: t({ en: 'Choose one', ar: 'اختر المحافظة' }),
    area: t({ en: 'Area', ar: 'المنطقة' }),
    street: t({ en: 'Street and building', ar: 'الشارع والمبنى' }),
    payment: t({ en: 'Payment', ar: 'الدفع' }),
    yourOrder: t({ en: 'Your order', ar: 'طلبك' }),
    placeOrder: t({ en: 'Place order', ar: 'تأكيد الطلب' }),
    outOfStock: t({
      en: 'A piece in your bag sold out while you were here. Your bag now shows what is left.',
      ar: 'نفدت قطعة من حقيبتك أثناء وجودك هنا. حقيبتك تعرض الآن المتوفر.',
    }),
    priceChanged: t({
      en: 'A price changed while you were here. Check the new total, then place your order.',
      ar: 'تغيّر سعر أثناء وجودك هنا. راجع الإجمالي الجديد ثم أكّد طلبك.',
    }),
    methods: {
      standard: t({ en: 'Standard', ar: 'عادي' }),
      standardNote: t({
        en: '2 to 4 working days',
        ar: 'من 2 إلى 4 أيام عمل',
      }),
      express: t({ en: 'Express', ar: 'سريع' }),
      expressNote: t({
        en: 'Next working day in Cairo and Giza',
        ar: 'يوم العمل التالي في القاهرة والجيزة',
      }),
      cash: t({ en: 'Cash on delivery', ar: 'الدفع عند الاستلام' }),
      cashNote: t({
        en: 'Pay the courier when it arrives',
        ar: 'ادفع للمندوب عند وصول الطلب',
      }),
      card: t({ en: 'Card', ar: 'بطاقة' }),
      cardNote: t({
        en: 'Visa, Mastercard or Meeza',
        ar: 'فيزا أو ماستركارد أو ميزة',
      }),
      fawry: t({ en: 'Fawry', ar: 'فوري' }),
      fawryNote: t({
        en: 'Pay with a code at any Fawry point',
        ar: 'ادفع بكود من أي نقطة فوري',
      }),
    },
    youPayCash: t({
      en: 'You pay in cash when it arrives.',
      ar: 'تدفع نقدًا عند الاستلام.',
    }),
    placedTitle: t({ en: 'Your order is placed', ar: 'تم استلام طلبك' }),
    placedText: insert(
      t({
        en: 'Order {{reference}}. We sent the details to {{email}}.',
        ar: 'الطلب {{reference}}. أرسلنا التفاصيل إلى {{email}}.',
      }),
    ),
    follow: t({ en: 'Follow this order', ar: 'تتبّع هذا الطلب' }),
    arrivesBy: insert(t({ en: 'Arrives by {{day}}', ar: 'يصل قبل {{day}}' })),
  },
} satisfies Dictionary

export default content
