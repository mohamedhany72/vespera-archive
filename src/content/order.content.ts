import type { Dictionary } from 'intlayer'
import { insert, t } from 'intlayer'

const content = {
  key: 'order',
  content: {
    title: t({ en: 'Find an order', ar: 'تتبّع طلبك' }),
    text: t({
      en: 'Use the order number from your confirmation email. You do not need an account.',
      ar: 'استخدم رقم الطلب من رسالة التأكيد. لا تحتاج إلى حساب.',
    }),
    orderNumber: t({ en: 'Order number', ar: 'رقم الطلب' }),
    contact: t({ en: 'Email or mobile', ar: 'البريد أو الموبايل' }),
    findOrder: t({ en: 'Find order', ar: 'ابحث عن الطلب' }),
    missing: t({
      en: 'No order matches that number and contact. Check both and try again.',
      ar: 'لا يوجد طلب بهذا الرقم وبيانات التواصل. راجعهما وحاول مرة أخرى.',
    }),
    limited: t({
      en: 'Too many tries for this order. Wait ten minutes and try again.',
      ar: 'محاولات كثيرة لهذا الطلب. انتظر عشر دقائق ثم حاول مرة أخرى.',
    }),
    placed: t({ en: 'Placed', ar: 'تم الطلب' }),
    packed: t({ en: 'Packed', ar: 'تم التجهيز' }),
    withCourier: t({ en: 'With the courier', ar: 'مع المندوب' }),
    delivered: t({ en: 'Delivered', ar: 'تم التوصيل' }),
    arrivesOn: insert(
      t({
        en: 'Order {{reference}} arrives on {{day}}.',
        ar: 'الطلب {{reference}} يصل يوم {{day}}.',
      }),
    ),
    arrived: insert(
      t({
        en: 'Order {{reference}} has arrived.',
        ar: 'وصل الطلب {{reference}}.',
      }),
    ),
    pickedUpToday: insert(
      t({
        en: 'Picked up today at {{time}}',
        ar: 'استلمه المندوب اليوم {{time}}',
      }),
    ),
    courierCalls: t({
      en: 'The courier calls before arriving',
      ar: 'يتصل بك المندوب قبل الوصول',
    }),
    totalIs: insert(t({ en: 'Total {{price}}', ar: 'الإجمالي {{price}}' })),
    accountHint: t({
      en: 'Sign in to see all your orders',
      ar: 'سجّل الدخول لترى كل طلباتك',
    }),
    accountTitle: t({ en: 'Your orders', ar: 'طلباتك' }),
    signedInAs: insert(
      t({ en: 'Signed in as {{email}}', ar: 'مسجّل الدخول باسم {{email}}' }),
    ),
    signOut: t({ en: 'Sign out', ar: 'تسجيل الخروج' }),
    noOrders: t({
      en: 'Orders you place while signed in appear here.',
      ar: 'الطلبات التي تؤكدها بعد تسجيل الدخول تظهر هنا.',
    }),
    shopTheCollection: t({ en: 'Shop the collection', ar: 'تسوّق المجموعة' }),
    signIn: t({ en: 'Sign in', ar: 'تسجيل الدخول' }),
    signUp: t({ en: 'Create an account', ar: 'إنشاء حساب' }),
    signInText: t({
      en: 'An account keeps every order you place in one list.',
      ar: 'الحساب يجمع كل طلباتك في قائمة واحدة.',
    }),
    name: t({ en: 'Full name', ar: 'الاسم بالكامل' }),
    email: t({ en: 'Email', ar: 'البريد الإلكتروني' }),
    password: t({ en: 'Password', ar: 'كلمة المرور' }),
    toSignUp: t({
      en: 'New here? Create an account',
      ar: 'ليس لديك حساب؟ أنشئ حسابًا',
    }),
    toSignIn: t({
      en: 'Already have an account? Sign in',
      ar: 'لديك حساب؟ سجّل الدخول',
    }),
    wrongPassword: t({
      en: 'That email and password do not match.',
      ar: 'البريد وكلمة المرور غير متطابقين.',
    }),
    emailTaken: t({
      en: 'This email already has an account. Sign in instead.',
      ar: 'هذا البريد له حساب بالفعل. سجّل الدخول.',
    }),
  },
} satisfies Dictionary

export default content
