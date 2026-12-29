import type { Dictionary } from 'intlayer'
import { t } from 'intlayer'

const content = {
  key: 'account',
  content: {
    name: t({ en: 'Name', ar: 'الاسم' }),
    nameText: t({
      en: 'Shown at the top of the site while you are signed in.',
      ar: 'يظهر أعلى الموقع أثناء تسجيل دخولك.',
    }),
    fullName: t({ en: 'Full name', ar: 'الاسم بالكامل' }),
    saveName: t({ en: 'Save name', ar: 'حفظ الاسم' }),
    nameSaved: t({ en: 'Name saved.', ar: 'تم حفظ الاسم.' }),
    email: t({ en: 'Email', ar: 'البريد الإلكتروني' }),
    emailText: t({
      en: 'You sign in with it. Past orders keep the email you gave at checkout.',
      ar: 'تسجّل الدخول به. الطلبات السابقة تحتفظ بالبريد الذي كتبته عند الشراء.',
    }),
    saveEmail: t({ en: 'Save email', ar: 'حفظ البريد' }),
    emailSaved: t({ en: 'Email saved.', ar: 'تم حفظ البريد.' }),
    emailTaken: t({
      en: 'Another account uses this email.',
      ar: 'هذا البريد مستخدم في حساب آخر.',
    }),
    password: t({ en: 'Password', ar: 'كلمة المرور' }),
    passwordText: t({
      en: 'Changing it signs you out on your other devices.',
      ar: 'تغييرها يسجّل خروجك من أجهزتك الأخرى.',
    }),
    currentPassword: t({ en: 'Current password', ar: 'كلمة المرور الحالية' }),
    newPassword: t({ en: 'New password', ar: 'كلمة المرور الجديدة' }),
    changePassword: t({ en: 'Change password', ar: 'تغيير كلمة المرور' }),
    passwordChanged: t({
      en: 'Password changed.',
      ar: 'تم تغيير كلمة المرور.',
    }),
    wrongPassword: t({
      en: 'That is not your current password.',
      ar: 'هذه ليست كلمة مرورك الحالية.',
    }),
    remove: t({ en: 'Delete account', ar: 'حذف الحساب' }),
    removeText: t({
      en: 'Your name, email and password are removed from the account and you are signed out everywhere. Orders stay on record, and you can still find them with their number.',
      ar: 'نحذف الحساب باسمك وبريدك وكلمة مرورك ونسجّل خروجك من كل الأجهزة. تبقى الطلبات مسجّلة، ويمكنك العثور عليها برقمها.',
    }),
    removeTitle: t({ en: 'Delete your account?', ar: 'هل تريد حذف حسابك؟' }),
    removeConfirm: t({
      en: 'This cannot be undone. Enter your password to confirm.',
      ar: 'لا يمكن التراجع عن الحذف. اكتب كلمة مرورك للتأكيد.',
    }),
    keep: t({ en: 'Keep account', ar: 'الاحتفاظ بالحساب' }),
  },
} satisfies Dictionary

export default content
