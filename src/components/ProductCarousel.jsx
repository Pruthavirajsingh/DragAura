import './ProductCarousel.css'

const IMAGES = [
  { src: '/images/Dragaura Product 1.webp', alt: 'DragAura compute node — front view' },
  { src: '/images/Dragaura Product 2.webp', alt: 'DragAura compute node — angle view' },
  { src: '/images/Dragaura Product 3.webp', alt: 'DragAura compute node — detail view' },
]

export default function ProductCarousel() {
  // Duplicate for seamless infinite loop
  const slides = [...IMAGES, ...IMAGES]

  return (
    <div className="pc">
      <div className="pc__track">
        {slides.map((img, i) => (
          <div key={i} className="pc__card">
            <img src={img.src} alt={img.alt} className="pc__img" draggable={false} />
          </div>
        ))}
      </div>
    </div>
  )
}
