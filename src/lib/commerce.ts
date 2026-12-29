// Facts the storefront, the server and the database all agree on.

export const CATEGORIES = ['outerwear', 'knitwear', 'tailoring'] as const
export const SIZES = ['XS', 'S', 'M', 'L', 'XL'] as const
export const DYES = ['charcoal', 'olive', 'oxblood', 'bone', 'ash'] as const
export const SIZE_GUIDES = ['outerwear', 'knitwear', 'bottoms'] as const
export const SORTS = ['newest', 'price-asc', 'price-desc'] as const
export const DELIVERY_METHODS = ['standard', 'express'] as const
export const PAYMENT_METHODS = ['cash', 'card', 'fawry'] as const
export const ORDER_STATUSES = [
  'placed',
  'packed',
  'with_courier',
  'delivered',
] as const

export type Category = (typeof CATEGORIES)[number]
export type Size = (typeof SIZES)[number]
export type Dye = (typeof DYES)[number]
export type SizeGuide = (typeof SIZE_GUIDES)[number]
export type Sort = (typeof SORTS)[number]
export type DeliveryMethod = (typeof DELIVERY_METHODS)[number]
export type PaymentMethod = (typeof PAYMENT_METHODS)[number]
export type OrderStatus = (typeof ORDER_STATUSES)[number]

export type Localized = { en: string; ar: string }

export const DELIVERY_CENTS: Record<DeliveryMethod, number> = {
  standard: 120_00,
  express: 220_00,
}
export const DELIVERY_WORKING_DAYS: Record<DeliveryMethod, number> = {
  standard: 4,
  express: 1,
}

export const MAX_QTY = 10

export const EXPRESS_GOVERNORATES: ReadonlyArray<string> = ['cairo', 'giza']

export const GOVERNORATES = [
  { id: 'cairo', en: 'Cairo', ar: 'القاهرة' },
  { id: 'giza', en: 'Giza', ar: 'الجيزة' },
  { id: 'alexandria', en: 'Alexandria', ar: 'الإسكندرية' },
  { id: 'aswan', en: 'Aswan', ar: 'أسوان' },
  { id: 'asyut', en: 'Asyut', ar: 'أسيوط' },
  { id: 'beheira', en: 'Beheira', ar: 'البحيرة' },
  { id: 'beni-suef', en: 'Beni Suef', ar: 'بني سويف' },
  { id: 'dakahlia', en: 'Dakahlia', ar: 'الدقهلية' },
  { id: 'damietta', en: 'Damietta', ar: 'دمياط' },
  { id: 'faiyum', en: 'Faiyum', ar: 'الفيوم' },
  { id: 'gharbia', en: 'Gharbia', ar: 'الغربية' },
  { id: 'ismailia', en: 'Ismailia', ar: 'الإسماعيلية' },
  { id: 'kafr-el-sheikh', en: 'Kafr El Sheikh', ar: 'كفر الشيخ' },
  { id: 'luxor', en: 'Luxor', ar: 'الأقصر' },
  { id: 'matrouh', en: 'Matrouh', ar: 'مطروح' },
  { id: 'minya', en: 'Minya', ar: 'المنيا' },
  { id: 'monufia', en: 'Monufia', ar: 'المنوفية' },
  { id: 'new-valley', en: 'New Valley', ar: 'الوادي الجديد' },
  { id: 'north-sinai', en: 'North Sinai', ar: 'شمال سيناء' },
  { id: 'port-said', en: 'Port Said', ar: 'بورسعيد' },
  { id: 'qalyubia', en: 'Qalyubia', ar: 'القليوبية' },
  { id: 'qena', en: 'Qena', ar: 'قنا' },
  { id: 'red-sea', en: 'Red Sea', ar: 'البحر الأحمر' },
  { id: 'sharqia', en: 'Sharqia', ar: 'الشرقية' },
  { id: 'sohag', en: 'Sohag', ar: 'سوهاج' },
  { id: 'south-sinai', en: 'South Sinai', ar: 'جنوب سيناء' },
  { id: 'suez', en: 'Suez', ar: 'السويس' },
] as const
export const GOVERNORATE_IDS = GOVERNORATES.map(({ id }) => id) as [
  (typeof GOVERNORATES)[number]['id'],
  ...Array<(typeof GOVERNORATES)[number]['id']>,
]
export type Governorate = (typeof GOVERNORATES)[number]['id']
