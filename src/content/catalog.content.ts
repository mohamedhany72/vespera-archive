import type { Dictionary } from 'intlayer'
import { insert, plural, t } from 'intlayer'

const content = {
  key: 'catalog',
  content: {
    title: t({ en: 'The winter collection', ar: 'مجموعة الشتاء' }),
    all: t({ en: 'All', ar: 'الكل' }),
    category: t({ en: 'Category', ar: 'الفئة' }),
    sort: t({ en: 'Sort', ar: 'الترتيب' }),
    sorts: {
      newest: t({ en: 'Newest first', ar: 'الأحدث أولًا' }),
      priceAsc: t({ en: 'Lowest price first', ar: 'الأقل سعرًا أولًا' }),
      priceDesc: t({ en: 'Highest price first', ar: 'الأعلى سعرًا أولًا' }),
    },
    filter: t({ en: 'Filter', ar: 'فلترة' }),
    filterOn: insert(
      t({ en: 'Filter, {{count}} on', ar: 'فلترة، {{count}} مفعّل' }),
    ),
    clearFilters: t({ en: 'Clear filters', ar: 'مسح الفلاتر' }),
    piecesInSize: t({
      en: plural({
        one: '{{count}} piece in size {{size}}',
        other: '{{count}} pieces in size {{size}}',
      }),
      ar: plural({
        zero: 'لا توجد قطع بمقاس {{size}}',
        one: 'قطعة واحدة بمقاس {{size}}',
        two: 'قطعتان بمقاس {{size}}',
        few: '{{count}} قطع بمقاس {{size}}',
        many: '{{count}} قطعة بمقاس {{size}}',
        other: '{{count}} قطعة بمقاس {{size}}',
      }),
    }),
    showPieces: t({
      en: plural({
        one: 'Show {{count}} piece',
        other: 'Show {{count}} pieces',
      }),
      ar: plural({
        zero: 'لا توجد قطع',
        one: 'اعرض قطعة واحدة',
        two: 'اعرض قطعتين',
        few: 'اعرض {{count}} قطع',
        many: 'اعرض {{count}} قطعة',
        other: 'اعرض {{count}} قطعة',
      }),
    }),
    piecesFor: t({
      en: plural({
        one: '{{count}} piece for "{{query}}"',
        other: '{{count}} pieces for "{{query}}"',
      }),
      ar: plural({
        zero: 'لا توجد قطع لكلمة "{{query}}"',
        one: 'قطعة واحدة لكلمة "{{query}}"',
        two: 'قطعتان لكلمة "{{query}}"',
        few: '{{count}} قطع لكلمة "{{query}}"',
        many: '{{count}} قطعة لكلمة "{{query}}"',
        other: '{{count}} قطعة لكلمة "{{query}}"',
      }),
    }),
    sizeGone: insert(
      t({
        en: '{{size}} is sold out in every piece shown.',
        ar: 'مقاس {{size}} غير متوفر في كل القطع المعروضة.',
      }),
    ),
    empty: t({
      en: 'No piece matches these filters. Clear them to see the whole collection.',
      ar: 'لا توجد قطعة بهذه الفلاتر. امسحها لترى المجموعة كاملة.',
    }),
    emptySearch: t({
      en: 'Try a fabric or a garment, such as wool or trench.',
      ar: 'جرّب اسم خامة أو قطعة، مثل صوف أو ترنش.',
    }),
    quickAdd: insert(
      t({ en: 'Choose a size of {{name}}', ar: 'اختر مقاس {{name}}' }),
    ),
    quickAddFailed: t({
      en: 'Sizes did not load. Try again.',
      ar: 'لم تظهر المقاسات. حاول مرة أخرى.',
    }),
  },
} satisfies Dictionary

export default content
