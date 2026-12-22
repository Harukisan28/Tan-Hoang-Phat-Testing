import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import styles from './ProductGallery.module.css';

interface ProductGalleryProps {
  /** Every photo of the product; the first one is the one shown on the page. */
  images: string[];
  alt: string;
  /** Description printed directly under the photo. */
  caption?: string;
  /** Photo credit, shown under the description when the sheet provides one. */
  credit?: string;
}

/**
 * Shows the first photo of the sheet's `image` cell. Clicking it opens the
 * enlarged view, where the other photos are reachable with the arrow buttons,
 * the arrow keys, or a click outside the photo to close.
 */
export function ProductGallery({ images, alt, caption, credit }: ProductGalleryProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const zoomButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const hasMultiple = images.length > 1;
  const isOpen = openIndex !== null;

  const step = (delta: number) => setOpenIndex((current) => (
    current === null ? current : (current + delta + images.length) % images.length
  ));

  useEffect(() => {
    if (!isOpen) return;

    closeButtonRef.current?.focus();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setOpenIndex(null);
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        setOpenIndex((current) => (current === null ? current : (current - 1 + images.length) % images.length));
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        setOpenIndex((current) => (current === null ? current : (current + 1) % images.length));
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
      zoomButtonRef.current?.focus();
    };
  }, [isOpen, images.length]);

  if (images.length === 0) return null;

  return (
    <>
      <figure className={styles.media}>
        <button
          ref={zoomButtonRef}
          type="button"
          className={styles.zoomButton}
          onClick={() => setOpenIndex(0)}
          aria-label={`Xem ảnh lớn: ${alt}`}
        >
          <img src={images[0]} alt={alt} loading="eager" decoding="async" />
          <span className={styles.zoomBadge} aria-hidden="true">
            <Maximize2 size={15} />
            {hasMultiple ? `${images.length} ảnh` : 'Phóng to'}
          </span>
        </button>

        {(caption || credit) && (
          <figcaption className={styles.caption}>
            {caption && <p className={styles.captionText}>{caption}</p>}
            {credit && <p className={styles.credit}>{credit}</p>}
          </figcaption>
        )}
      </figure>

      {isOpen && createPortal(
        <div
          className={styles.overlay}
          role="dialog"
          aria-modal="true"
          aria-label={`Ảnh sản phẩm: ${alt}`}
          onClick={() => setOpenIndex(null)}
        >
          <button
            ref={closeButtonRef}
            type="button"
            className={`${styles.roundButton} ${styles.closeButton}`}
            onClick={() => setOpenIndex(null)}
            aria-label="Đóng ảnh lớn"
          >
            <X aria-hidden="true" size={22} />
          </button>

          {hasMultiple && (
            <>
              <button
                type="button"
                className={`${styles.roundButton} ${styles.prevButton}`}
                onClick={(event) => { event.stopPropagation(); step(-1); }}
                aria-label="Ảnh trước"
              >
                <ChevronLeft aria-hidden="true" size={26} />
              </button>
              <button
                type="button"
                className={`${styles.roundButton} ${styles.nextButton}`}
                onClick={(event) => { event.stopPropagation(); step(1); }}
                aria-label="Ảnh tiếp theo"
              >
                <ChevronRight aria-hidden="true" size={26} />
              </button>
            </>
          )}

          <figure className={styles.viewer} onClick={(event) => event.stopPropagation()}>
            <img
              className={styles.viewerImage}
              src={images[openIndex]}
              alt={`${alt} — ảnh ${openIndex + 1} trên ${images.length}`}
            />
            <figcaption className={styles.viewerCounter}>
              {openIndex + 1} / {images.length}
            </figcaption>
          </figure>
        </div>,
        document.body,
      )}
    </>
  );
}
