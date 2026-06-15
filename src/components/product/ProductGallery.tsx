import { useState } from 'react'

interface ProductGalleryProps {
  images: string[]
  title: string
}

export default function ProductGallery({ images, title }: ProductGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0)
  const activeImage = images[activeIndex] ?? images[0]

  return (
    <div className="space-y-4">
      <div className="aspect-square overflow-hidden rounded-2xl border border-ink-200/80 bg-ink-50">
        <img
          src={activeImage}
          alt={title}
          className="h-full w-full object-cover"
        />
      </div>

      {images.length > 1 && (
        <div className="grid grid-cols-4 gap-3">
          {images.map((image, index) => (
            <button
              key={`${image}-${index}`}
              type="button"
              onClick={() => setActiveIndex(index)}
              className={`aspect-square overflow-hidden rounded-xl border-2 bg-ink-50 transition-all ${
                index === activeIndex
                  ? 'border-brand-500 ring-2 ring-brand-500/20'
                  : 'border-ink-200 hover:border-ink-300'
              }`}
              aria-label={`Снимка ${index + 1} от ${images.length}`}
              aria-current={index === activeIndex}
            >
              <img src={image} alt="" className="h-full w-full object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
