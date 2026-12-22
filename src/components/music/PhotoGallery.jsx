import { useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { galleryPhotos, photoSrc } from '../../data/musicVideos';

const Arrow = ({ dir, label, onClick }) => (
  <button
    type="button"
    onClick={onClick}
    aria-label={label}
    className="hidden md:inline-flex h-11 w-11 items-center justify-center rounded-full ring-1 ring-cream/25 text-cream hover:bg-cream/5 hover:ring-cream/40 transition-all duration-300"
  >
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={dir === 'prev' ? 'M15 19l-7-7 7-7' : 'M9 5l7 7-7 7'} />
    </svg>
  </button>
);

// Horizontally scrollable photo strip: swipe on touch, trackpad/shift+wheel or arrows on desktop.
const PhotoGallery = () => {
  const { t } = useTranslation();
  const track = useRef(null);

  const scroll = (dir) => {
    const el = track.current;
    if (el) el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: 'smooth' });
  };

  return (
    <section aria-label={t('music.gallery.label')} className="pb-16 md:pb-24">
      <div className="container-width flex justify-end gap-3 mb-4">
        <Arrow dir="prev" label={t('music.gallery.prev')} onClick={() => scroll(-1)} />
        <Arrow dir="next" label={t('music.gallery.next')} onClick={() => scroll(1)} />
      </div>

      <ul
        ref={track}
        tabIndex={0}
        className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4 [scrollbar-width:thin] [scrollbar-color:rgb(255_255_255/0.2)_transparent] px-4 sm:px-6 lg:px-8 xl:px-[calc((100%-80rem)/2+2rem)] scroll-px-4 sm:scroll-px-6 lg:scroll-px-8 xl:scroll-px-[calc((100%-80rem)/2+2rem)] focus:outline-none focus-visible:ring-2 focus-visible:ring-ember-400/60"
      >
        {galleryPhotos.map((p) => (
          <li key={p.name} className="shrink-0 snap-start">
            <picture>
              <source srcSet={photoSrc(p.name, 'webp')} type="image/webp" />
              <img
                src={photoSrc(p.name, 'jpg')}
                alt={t(`music.gallery.alts.${p.name}`)}
                width={p.width}
                height={p.height}
                loading="lazy"
                decoding="async"
                className="h-72 md:h-96 w-auto rounded-2xl ring-1 ring-cream/10 object-cover"
              />
            </picture>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default PhotoGallery;
