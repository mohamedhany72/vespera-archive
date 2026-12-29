import { Link } from '@tanstack/react-router'
import { useIntlayer } from 'react-intlayer'

import { Callouts } from '#/components/garment/fabric'
import { Photo } from '#/components/ui/photo'

export function Runway() {
  const text = useIntlayer('home')
  const { looks } = text
  const pieces = [
    {
      slug: 'compline-coat',
      photo: 'compline',
      gsm: 620,
      weightLevel: 5,
      drapeLevel: 4,
      ...looks.compline,
    },
    {
      slug: 'limestone-jacket',
      photo: 'limestone',
      gsm: 480,
      weightLevel: 4,
      drapeLevel: 2,
      ...looks.limestone,
    },
    {
      slug: 'dusk-trench',
      photo: 'dusk',
      gsm: 340,
      weightLevel: 3,
      drapeLevel: 5,
      ...looks.dusk,
    },
    {
      slug: 'ember-parka',
      photo: 'ember',
      gsm: 180,
      weightLevel: 2,
      drapeLevel: 3,
      ...looks.ember,
    },
  ] as const
  return (
    <section
      id="runway"
      aria-labelledby="runway-title"
      className="runway overflow-x-clip py-section"
    >
      <div data-runway-track className="runway-track">
        <div
          data-runway-stage
          className="runway-stage shell motion-reduce:relative"
        >
          <div className="pb-10 lg:absolute lg:z-10 lg:start-[calc(var(--gutter)+var(--lead)+1.5rem)] lg:end-gutter lg:top-0 lg:pb-0">
            <h2
              id="runway-title"
              className="font-display text-display-md lg:text-display-lg"
            >
              {text.runwayTitle}
            </h2>
            <p className="max-w-125 pt-2 text-body text-muted-foreground lg:pt-4 lg:text-title">
              {text.runwayText}
            </p>
          </div>
          <ul className="scrollbar-none -mx-gutter snap-x snap-mandatory scroll-px-gutter overflow-x-auto px-gutter max-lg:flex max-lg:gap-3 runway-looks lg:mx-0 lg:overflow-visible lg:px-0">
            {pieces.map((piece) => (
              <li
                key={piece.slug}
                data-look
                className="relative w-70 shrink-0 snap-start lg:w-auto"
              >
                <Link
                  to="/{-$locale}/garment/$slug"
                  params={{ slug: piece.slug }}
                  className="block"
                >
                  <Photo
                    data-look-photo
                    name={piece.photo}
                    alt=""
                    sizes="(min-width: 64rem) 480px, 280px"
                    className="aspect-3/4 origin-bottom-left rtl:origin-bottom-right"
                  />
                  <div data-look-copy className="pt-4 lg:relative">
                    <h3 className="font-display text-display-sm whitespace-nowrap">
                      {piece.name}
                    </h3>
                    <p className="pb-3 text-label whitespace-nowrap text-muted-foreground">
                      {piece.fabric}
                    </p>
                    <Callouts
                      gsm={piece.gsm}
                      weightLevel={piece.weightLevel}
                      drape={piece.drape}
                      drapeLevel={piece.drapeLevel}
                    />
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
