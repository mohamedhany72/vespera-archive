// Fills an empty development database with the winter collection.
// Run with: npm run db:seed
import { sql } from 'drizzle-orm'

import '../../scripts/env.mjs'
import type { Dye, Size } from '../lib/commerce.ts'
import { SIZES } from '../lib/commerce.ts'
import type { NewGarment, NewSizeGuideRow } from './schema.ts'

const { hostname } = new URL(process.env.DATABASE_URL ?? 'postgres://unset')
const local = ['localhost', '127.0.0.1', '[::1]'].includes(hostname)
if (!local && !process.argv.includes('--remote')) {
  console.error(
    `DATABASE_URL points at ${hostname}. Seeding replaces the catalogue and all orders. Run "npm run db:seed -- --remote" if that is what you want.`,
  )
  process.exit(1)
}

const { db } = await import('./index.ts')
const {
  collections,
  dropWaitlist,
  garments,
  garmentVariants,
  orderItems,
  orders,
  sizeGuides,
} = await import('./schema.ts')

const [{ count }] = await db
  .select({ count: sql<number>`count(*)::int` })
  .from(orders)
if (count > 1 && !process.argv.includes('--reset')) {
  console.error(
    `This database holds ${count} orders. Seeding deletes them. Run "npm run db:seed -- --reset" if that is what you want.`,
  )
  process.exit(1)
}

type Stock = [number, number, number, number, number] // XS S M L XL
type Piece = Omit<NewGarment, 'collectionId' | 'releasedAt'> & {
  colors: Partial<Record<Dye, Stock>>
}

const dryClean = { careEn: 'Dry clean only', careAr: 'تنظيف جاف فقط' }
const coldWash = {
  careEn: 'Hand wash cold, dry flat',
  careAr: 'غسيل يدوي بماء بارد، وتجفيف على سطح مستوٍ',
}
const machineWash = {
  careEn: 'Machine wash cold',
  careAr: 'غسيل بالغسالة بماء بارد',
}
const wool = { materialEn: 'The wool', materialAr: 'الصوف' }
const cotton = { materialEn: 'The cotton', materialAr: 'القطن' }

// Newest first.
const pieces: Array<Piece> = [
  {
    slug: 'compline-coat',
    category: 'outerwear',
    featured: true,
    nameEn: 'Compline Coat',
    nameAr: 'معطف كومبلين',
    descriptionEn:
      'A long, straight coat with a hidden front and an oxblood lining that shows only when you move.',
    descriptionAr:
      'معطف طويل مستقيم بإغلاق مخفي وبطانة عنّابية لا تظهر إلا مع الحركة.',
    fabricEn: 'Double-faced wool',
    fabricAr: 'صوف مزدوج الوجه',
    ...wool,
    madeOfEn: 'Wool 90%, cashmere 10%',
    madeOfAr: 'صوف 90%، كشمير 10%',
    ...dryClean,
    weightGsm: 620,
    weightLevel: 5,
    drapeEn: 'Holds its line',
    drapeAr: 'يحافظ على خطّه',
    drapeLevel: 4,
    priceCents: 18_400_00,
    sizeGuide: 'outerwear',
    photo: 'compline',
    photoFeature: 'hero',
    photoFlat: 'flat',
    photoWorn: 'worn',
    colors: {
      charcoal: [4, 0, 9, 7, 3],
      olive: [2, 5, 6, 0, 2],
      bone: [0, 3, 4, 4, 0],
    },
  },
  {
    slug: 'dusk-trench',
    category: 'outerwear',
    featured: true,
    nameEn: 'Dusk Trench',
    nameAr: 'ترنش الغسق',
    descriptionEn:
      'A belted trench in waxed cotton that keeps rain out and softens with every wear.',
    descriptionAr:
      'ترنش بحزام من القطن المشمّع يمنع المطر ويزداد نعومة مع كل ارتداء.',
    fabricEn: 'Waxed cotton',
    fabricAr: 'قطن مشمّع',
    ...cotton,
    madeOfEn: 'Cotton 100%, wax finish',
    madeOfAr: 'قطن 100%، بطبقة شمع',
    careEn: 'Wipe clean, do not wash',
    careAr: 'يُمسح بقطعة مبللة ولا يُغسل',
    weightGsm: 340,
    weightLevel: 3,
    drapeEn: 'Crisp',
    drapeAr: 'مشدود',
    drapeLevel: 5,
    priceCents: 14_900_00,
    sizeGuide: 'outerwear',
    photo: 'dusk',
    photoWorn: 'dusk',
    colors: { olive: [0, 4, 6, 5, 2] },
  },
  {
    slug: 'ash-car-coat',
    category: 'outerwear',
    nameEn: 'Ash Car Coat',
    nameAr: 'معطف الرماد القصير',
    descriptionEn:
      'A short, single-breasted coat that ends above the knee, so it sits well in a car seat.',
    descriptionAr:
      'معطف قصير بصف أزرار واحد ينتهي فوق الركبة، فيبقى مريحًا أثناء القيادة.',
    fabricEn: 'Brushed wool',
    fabricAr: 'صوف ممشّط',
    ...wool,
    madeOfEn: 'Wool 80%, polyamide 20%',
    madeOfAr: 'صوف 80%، بولي أميد 20%',
    ...dryClean,
    weightGsm: 520,
    weightLevel: 4,
    drapeEn: 'Holds its line',
    drapeAr: 'يحافظ على خطّه',
    drapeLevel: 4,
    priceCents: 13_800_00,
    sizeGuide: 'outerwear',
    photo: 'carcoat',
    photoFlat: 'carcoat',
    colors: { ash: [2, 5, 0, 6, 3] },
  },
  {
    slug: 'halflight-knit',
    category: 'knitwear',
    featured: true,
    nameEn: 'Halflight Knit',
    nameAr: 'تريكو نصف الضوء',
    descriptionEn:
      'A roll-neck in ribbed merino, close at the neck and easy through the body.',
    descriptionAr:
      'تريكو برقبة عالية من الميرينو المضلّع، ملتصق عند الرقبة ومريح على الجسم.',
    fabricEn: 'Ribbed merino',
    fabricAr: 'صوف ميرينو مضلّع',
    materialEn: 'The merino',
    materialAr: 'الميرينو',
    madeOfEn: 'Merino wool 100%',
    madeOfAr: 'صوف ميرينو 100%',
    ...coldWash,
    weightGsm: 380,
    weightLevel: 3,
    drapeEn: 'Soft',
    drapeAr: 'ليّن',
    drapeLevel: 2,
    priceCents: 6_200_00,
    sizeGuide: 'knitwear',
    photo: 'knit',
    photoFlat: 'knit',
    colors: { ash: [0, 8, 11, 9, 4] },
  },
  {
    slug: 'limestone-jacket',
    category: 'outerwear',
    featured: true,
    nameEn: 'Limestone Jacket',
    nameAr: 'جاكيت الحجر الجيري',
    descriptionEn:
      'A collarless jacket in boiled wool with four patch pockets and matte buttons.',
    descriptionAr:
      'جاكيت بلا ياقة من الصوف المغلي، بأربعة جيوب خارجية وأزرار مطفية.',
    fabricEn: 'Boiled wool',
    fabricAr: 'صوف مغلي',
    ...wool,
    madeOfEn: 'Wool 100%',
    madeOfAr: 'صوف 100%',
    ...dryClean,
    weightGsm: 480,
    weightLevel: 4,
    drapeEn: 'Soft',
    drapeAr: 'ليّن',
    drapeLevel: 2,
    priceCents: 11_600_00,
    sizeGuide: 'outerwear',
    photo: 'limestone',
    photoWorn: 'limestone',
    colors: { bone: [0, 3, 5, 6, 2] },
  },
  {
    slug: 'umber-overshirt',
    category: 'outerwear',
    nameEn: 'Umber Overshirt',
    nameAr: 'أوفرشيرت الأرض',
    descriptionEn:
      'A canvas overshirt with two chest pockets, cut wide enough for a knit underneath.',
    descriptionAr:
      'أوفرشيرت من الكانفاس بجيبين على الصدر، وبقصّة تتسع لتريكو تحته.',
    fabricEn: 'Cotton canvas',
    fabricAr: 'كانفاس قطني',
    ...cotton,
    madeOfEn: 'Cotton 100%',
    madeOfAr: 'قطن 100%',
    ...machineWash,
    weightGsm: 310,
    weightLevel: 3,
    drapeEn: 'Crisp',
    drapeAr: 'مشدود',
    drapeLevel: 4,
    priceCents: 6_900_00,
    sizeGuide: 'outerwear',
    photo: 'overshirt',
    photoFlat: 'overshirt',
    colors: { olive: [3, 6, 0, 7, 4] },
  },
  {
    slug: 'cinder-trousers',
    category: 'tailoring',
    featured: true,
    nameEn: 'Cinder Trousers',
    nameAr: 'بنطلون الرماد',
    descriptionEn:
      'Wide, high-waisted trousers with two pleats and a pressed crease.',
    descriptionAr: 'بنطلون واسع بخصر عالٍ، بثنيتين من الأمام وكسرة مكوية.',
    fabricEn: 'Wool flannel',
    fabricAr: 'فلانيل صوف',
    materialEn: 'The flannel',
    materialAr: 'الفلانيل',
    madeOfEn: 'Wool 98%, elastane 2%',
    madeOfAr: 'صوف 98%، إيلاستين 2%',
    ...dryClean,
    weightGsm: 300,
    weightLevel: 3,
    drapeEn: 'Fluid',
    drapeAr: 'منسدل',
    drapeLevel: 2,
    priceCents: 7_400_00,
    sizeGuide: 'bottoms',
    photo: 'trousers',
    photoFlat: 'trousers',
    colors: { charcoal: [0, 6, 8, 5, 3] },
  },
  {
    slug: 'ember-parka',
    category: 'outerwear',
    featured: true,
    nameEn: 'Ember Parka',
    nameAr: 'باركا الجمر',
    descriptionEn:
      'A down parka with a high collar that folds small and weighs almost nothing.',
    descriptionAr:
      'باركا ريش بياقة عالية، تُطوى في مساحة صغيرة وتكاد لا تزن شيئًا.',
    fabricEn: 'Down in matte nylon',
    fabricAr: 'ريش داخل نايلون مطفي',
    materialEn: 'The down',
    materialAr: 'الريش',
    madeOfEn: 'Nylon shell, down fill',
    madeOfAr: 'نايلون من الخارج، حشو ريش',
    careEn: 'Machine wash cold, tumble dry low',
    careAr: 'غسيل بماء بارد وتجفيف على حرارة منخفضة',
    weightGsm: 180,
    weightLevel: 2,
    drapeEn: 'Airy',
    drapeAr: 'خفيف ومنفوش',
    drapeLevel: 3,
    priceCents: 16_200_00,
    sizeGuide: 'outerwear',
    photo: 'ember',
    photoWorn: 'ember',
    colors: { oxblood: [0, 4, 7, 4, 1] },
  },
  {
    slug: 'vigil-vest',
    category: 'outerwear',
    featured: true,
    nameEn: 'Vigil Vest',
    nameAr: 'صديري السهر',
    descriptionEn:
      'A quilted vest with snap buttons, thin enough to wear under a coat.',
    descriptionAr: 'صديري مبطّن بأزرار كبس، رفيع بما يكفي لارتدائه تحت المعطف.',
    fabricEn: 'Quilted nylon',
    fabricAr: 'نايلون مبطّن',
    materialEn: 'The nylon',
    materialAr: 'النايلون',
    madeOfEn: 'Nylon 100%, recycled fill',
    madeOfAr: 'نايلون 100%، حشو معاد تدويره',
    ...machineWash,
    weightGsm: 160,
    weightLevel: 2,
    drapeEn: 'Light',
    drapeAr: 'خفيف',
    drapeLevel: 3,
    priceCents: 8_300_00,
    sizeGuide: 'outerwear',
    photo: 'vest',
    photoFlat: 'vest',
    colors: { oxblood: [0, 5, 6, 6, 3] },
  },
  {
    slug: 'evenfall-cardigan',
    category: 'knitwear',
    nameEn: 'Evenfall Cardigan',
    nameAr: 'كارديجان المساء',
    descriptionEn:
      'A V-neck cardigan in lambswool with five buttons and a ribbed hem.',
    descriptionAr: 'كارديجان برقبة V من صوف الحملان، بخمسة أزرار وحافة مضلّعة.',
    fabricEn: 'Lambswool',
    fabricAr: 'صوف حملان',
    ...wool,
    madeOfEn: 'Lambswool 100%',
    madeOfAr: 'صوف حملان 100%',
    ...coldWash,
    weightGsm: 360,
    weightLevel: 3,
    drapeEn: 'Soft',
    drapeAr: 'ليّن',
    drapeLevel: 2,
    priceCents: 7_100_00,
    sizeGuide: 'knitwear',
    photo: 'cardigan',
    photoFlat: 'cardigan',
    colors: { charcoal: [3, 6, 0, 5, 2] },
  },
  {
    slug: 'lantern-crewneck',
    category: 'knitwear',
    nameEn: 'Lantern Crewneck',
    nameAr: 'تريكو الفانوس',
    descriptionEn:
      'A cabled crewneck in oxblood merino, knitted dense enough to wear on its own.',
    descriptionAr:
      'تريكو برقبة دائرية وضفائر من الميرينو العنّابي، كثيف بما يكفي لارتدائه وحده.',
    fabricEn: 'Cabled merino',
    fabricAr: 'صوف ميرينو بضفائر',
    materialEn: 'The merino',
    materialAr: 'الميرينو',
    madeOfEn: 'Merino wool 100%',
    madeOfAr: 'صوف ميرينو 100%',
    ...coldWash,
    weightGsm: 420,
    weightLevel: 4,
    drapeEn: 'Full',
    drapeAr: 'ممتلئ',
    drapeLevel: 3,
    priceCents: 6_600_00,
    sizeGuide: 'knitwear',
    photo: 'crew',
    photoFlat: 'crew',
    colors: { oxblood: [2, 7, 0, 6, 3] },
  },
  {
    slug: 'hollow-knit-vest',
    category: 'knitwear',
    nameEn: 'Hollow Knit Vest',
    nameAr: 'فيست تريكو أجوف',
    descriptionEn: 'An open-rib vest in cotton to layer over a shirt.',
    descriptionAr: 'فيست قطني بتضليع مفتوح يُلبس فوق القميص.',
    fabricEn: 'Open-rib cotton',
    fabricAr: 'قطن مضلّع',
    ...cotton,
    madeOfEn: 'Cotton 100%',
    madeOfAr: 'قطن 100%',
    ...coldWash,
    weightGsm: 280,
    weightLevel: 2,
    drapeEn: 'Soft',
    drapeAr: 'ليّن',
    drapeLevel: 2,
    priceCents: 4_800_00,
    sizeGuide: 'knitwear',
    photo: 'knitvest',
    photoFlat: 'knitvest',
    colors: { olive: [4, 6, 0, 6, 2] },
  },
  {
    slug: 'nocturne-blazer',
    category: 'tailoring',
    nameEn: 'Nocturne Blazer',
    nameAr: 'بليزر الليل',
    descriptionEn:
      'A double-breasted blazer with a peak lapel and a soft shoulder.',
    descriptionAr: 'بليزر بصفّي أزرار وياقة مدببة وكتف ليّن.',
    fabricEn: 'Wool flannel',
    fabricAr: 'فلانيل صوف',
    materialEn: 'The flannel',
    materialAr: 'الفلانيل',
    madeOfEn: 'Wool 100%',
    madeOfAr: 'صوف 100%',
    ...dryClean,
    weightGsm: 320,
    weightLevel: 3,
    drapeEn: 'Holds its line',
    drapeAr: 'يحافظ على خطّه',
    drapeLevel: 4,
    priceCents: 12_400_00,
    sizeGuide: 'outerwear',
    photo: 'blazer',
    photoFlat: 'blazer',
    colors: { charcoal: [2, 4, 0, 5, 2] },
  },
  {
    slug: 'candle-shirt',
    category: 'tailoring',
    nameEn: 'Candle Shirt',
    nameAr: 'قميص الشمعة',
    descriptionEn: 'A plain shirt in cotton poplin with a hidden button front.',
    descriptionAr: 'قميص سادة من البوبلين القطني بأزرار مخفية.',
    fabricEn: 'Cotton poplin',
    fabricAr: 'بوبلين قطني',
    ...cotton,
    madeOfEn: 'Cotton 100%',
    madeOfAr: 'قطن 100%',
    ...machineWash,
    weightGsm: 120,
    weightLevel: 1,
    drapeEn: 'Crisp',
    drapeAr: 'مشدود',
    drapeLevel: 4,
    priceCents: 4_200_00,
    sizeGuide: 'knitwear',
    photo: 'shirt',
    photoFlat: 'shirt',
    colors: { bone: [6, 9, 0, 8, 5] },
  },
  {
    slug: 'umber-skirt',
    category: 'tailoring',
    nameEn: 'Umber Skirt',
    nameAr: 'تنورة الأرض',
    descriptionEn: 'A long pleated skirt in wool that opens as you walk.',
    descriptionAr: 'تنورة صوف طويلة ببليسيه ينفتح مع المشي.',
    fabricEn: 'Pleated wool',
    fabricAr: 'صوف ببليسيه',
    ...wool,
    madeOfEn: 'Wool 100%',
    madeOfAr: 'صوف 100%',
    ...dryClean,
    weightGsm: 290,
    weightLevel: 2,
    drapeEn: 'Fluid',
    drapeAr: 'منسدل',
    drapeLevel: 2,
    priceCents: 7_900_00,
    sizeGuide: 'bottoms',
    photo: 'skirt',
    photoFlat: 'skirt',
    colors: { olive: [3, 5, 0, 4, 2] },
  },
]

const top = (
  rows: Array<[Size, number, number, number, number]>,
  guide: 'outerwear' | 'knitwear',
): Array<NewSizeGuideRow> =>
  rows.map(([size, chest, shoulder, sleeve, length]) => ({
    guide,
    size,
    chest,
    shoulder,
    sleeve,
    length,
  }))

const guides: Array<NewSizeGuideRow> = [
  ...top(
    [
      ['XS', 98, 41, 60, 118],
      ['S', 102, 42.5, 61, 119],
      ['M', 106, 44, 62, 120],
      ['L', 112, 45.5, 63, 121],
      ['XL', 118, 47, 64, 122],
    ],
    'outerwear',
  ),
  ...top(
    [
      ['XS', 94, 40, 58, 60],
      ['S', 98, 41, 59, 62],
      ['M', 102, 42.5, 60, 64],
      ['L', 108, 44, 61, 66],
      ['XL', 114, 45.5, 62, 68],
    ],
    'knitwear',
  ),
  ...(
    [
      ['XS', 64, 92, 29, 76],
      ['S', 68, 96, 29.5, 77],
      ['M', 72, 100, 30, 78],
      ['L', 78, 106, 30.5, 79],
      ['XL', 84, 112, 31, 80],
    ] as Array<[Size, number, number, number, number]>
  ).map(([size, waist, hip, rise, inseam]) => ({
    guide: 'bottoms' as const,
    size,
    waist,
    hip,
    rise,
    inseam,
  })),
]

await db.transaction(async (tx) => {
  await tx.delete(dropWaitlist)
  await tx.delete(orderItems)
  await tx.delete(orders)
  await tx.delete(garmentVariants)
  await tx.delete(garments)
  await tx.delete(collections)
  await tx.delete(sizeGuides)

  const released = new Date('2026-12-01T08:00:00Z')
  const [winter] = await tx
    .insert(collections)
    .values({
      slug: 'winter',
      nameEn: 'The winter collection',
      nameAr: 'مجموعة الشتاء',
      releasedAt: released,
    })
    .returning()

  for (const [rank, { colors, ...piece }] of pieces.entries()) {
    const [garment] = await tx
      .insert(garments)
      .values({
        ...piece,
        collectionId: winter.id,
        releasedAt: new Date(released.getTime() - rank * 3_600_000),
      })
      .returning()
    await tx.insert(garmentVariants).values(
      Object.entries(colors).flatMap(([color, stock], colorRank) =>
        SIZES.map((size, index) => ({
          garmentId: garment.id,
          size,
          color: color as Dye,
          colorRank,
          stockQty: stock[index],
          sku: `VA-${piece.slug}-${color}-${size}`.toUpperCase(),
        })),
      ),
    )
  }
  await tx.insert(sizeGuides).values(guides)

  // The sample order from the design, so the lookup page has something to find.
  const [order] = await tx
    .insert(orders)
    .values({
      reference: 'VA-20417',
      idempotencyKey: crypto.randomUUID(),
      email: 'nour@example.com',
      mobile: '01000000000',
      fullName: 'Nour Hassan',
      governorate: 'cairo',
      area: 'Zamalek',
      street: 'Example Street, building 12',
      delivery: 'standard',
      payment: 'cash',
      status: 'with_courier',
      subtotalCents: 24_600_00,
      deliveryCents: 120_00,
      totalCents: 24_720_00,
      arrivesOn: '2026-12-31',
      placedAt: new Date('2026-12-28T18:40:00+02:00'),
      packedAt: new Date('2026-12-29T11:15:00+02:00'),
      withCourierAt: new Date('2026-12-29T13:20:00+02:00'),
    })
    .returning()
  await tx.insert(orderItems).values([
    {
      orderId: order.id,
      nameEn: 'Compline Coat',
      nameAr: 'معطف كومبلين',
      photo: 'flat',
      size: 'M',
      color: 'charcoal',
      unitPriceCents: 18_400_00,
      qty: 1,
    },
    {
      orderId: order.id,
      nameEn: 'Halflight Knit',
      nameAr: 'تريكو نصف الضوء',
      photo: 'knit',
      size: 'M',
      color: 'ash',
      unitPriceCents: 6_200_00,
      qty: 1,
    },
  ])
})

console.log(
  `Seeded ${pieces.length} garments, ${guides.length} size rows and 1 sample order.`,
)
process.exit(0)
