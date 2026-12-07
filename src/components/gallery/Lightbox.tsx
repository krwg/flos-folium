import { useEffect } from 'react'
import { useI18n } from '../../lib/i18n'

type LightboxProps = {
  images: string[]
  index: number
  alt: string
  onClose: () => void
  onChange: (index: number) => void
}

export function Lightbox({
  images,
  index,
  alt,
  onClose,
  onChange,
}: LightboxProps) {
  const { t } = useI18n()

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
      if (event.key === 'ArrowRight') {
        onChange((index + 1) % images.length)
      }
      if (event.key === 'ArrowLeft') {
        onChange((index - 1 + images.length) % images.length)
      }
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKey)
    }
  }, [images.length, index, onChange, onClose])

  return (
    <div
      className="fixed inset-0 z-[80] flex items-center justify-center bg-ink/80 p-4"
      role="dialog"
      aria-modal="true"
      aria-label={t('specimen.lightboxLabel')}
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-5xl"
        onClick={(event) => event.stopPropagation()}
      >
        <img
          src={images[index]}
          alt={alt}
          className="max-h-[80vh] w-full object-contain bg-ivory"
        />

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <p className="ff-meta text-ivory">
            {index + 1} {t('collection.of')} {images.length}
          </p>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              className="min-h-11 border border-ivory/40 px-4 text-sm text-ivory"
              onClick={() =>
                onChange((index - 1 + images.length) % images.length)
              }
            >
              {t('common.previous')}
            </button>
            <button
              type="button"
              className="min-h-11 border border-ivory/40 px-4 text-sm text-ivory"
              onClick={() => onChange((index + 1) % images.length)}
            >
              {t('common.next')}
            </button>
            <button
              type="button"
              className="min-h-11 border border-ivory px-4 text-sm text-ivory"
              onClick={onClose}
            >
              {t('common.close')}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
