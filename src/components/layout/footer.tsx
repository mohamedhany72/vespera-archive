import { Link } from '@tanstack/react-router'
import { useIntlayer } from 'react-intlayer'

import { CATEGORIES } from '#/lib/commerce'

const link =
  'inline-block py-1.5 text-label text-muted-foreground transition-colors hover:text-foreground'

export function Footer() {
  const text = useIntlayer('common')
  return (
    <footer className="border-t">
      <div className="shell grid grid-cols-2 gap-x-6 gap-y-10 py-12 lg:grid-cols-[660fr_294fr_294fr] lg:gap-12 lg:py-16">
        <p className="col-span-2 font-wordmark text-[3rem] leading-[1.1] lg:col-span-1 lg:text-[4rem]">
          Vespera Archive
        </p>
        <nav aria-label={text.help.value}>
          <h2 className="pb-1.5 text-label font-medium">{text.help}</h2>
          <ul>
            <li>
              <Link to="/{-$locale}/find-order" className={link}>
                {text.findAnOrder}
              </Link>
            </li>
            <li>
              <Link to="/{-$locale}/delivery-and-returns" className={link}>
                {text.deliveryAndReturns}
              </Link>
            </li>
            <li>
              <Link to="/{-$locale}/size-guide" className={link}>
                {text.sizeGuide}
              </Link>
            </li>
          </ul>
        </nav>
        <nav aria-label={text.shop.value}>
          <h2 className="pb-1.5 text-label font-medium">{text.shop}</h2>
          <ul>
            {CATEGORIES.map((category) => (
              <li key={category}>
                <Link
                  to="/{-$locale}/collection"
                  search={{ category }}
                  className={link}
                >
                  {text.categories[category]}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  )
}
