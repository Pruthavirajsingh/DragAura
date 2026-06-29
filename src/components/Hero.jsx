import './Hero.css'

const FIVE_WS = [
  {
    w: 'Why',
    a: 'Every nation that builds its own defence begins from almost nothing, relearning what the world already knows. We exist to change that for India.',
  },
  {
    w: 'What',
    a: 'We study how the world\'s defence technology is engineered, drawn only from open and declassified sources, and organise it into knowledge builders can use.',
  },
  {
    w: 'Who',
    a: 'For Indian engineers, startups, research labs, and institutions building toward self-reliance.',
  },
  {
    w: 'When',
    a: 'Now. An institution in formation, beginning in the open with published research, while India has chosen to build.',
  },
  {
    w: 'Where',
    a: 'We begin close to home. India first, and the capabilities of Pakistan and China that matter most to it, studied entirely from the open record.',
  },
]

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero__inner">
        <h1 className="hero__title">
          We are building India&rsquo;s knowledge base for how defence is built.
        </h1>
        <p className="hero__sub">
          We study how the world is defended, so our nation can build it.
        </p>

        <div className="hero__ws">
          {FIVE_WS.map((item) => (
            <div key={item.w} className="hero__w">
              <span className="hero__w-q">{item.w}</span>
              <p className="hero__w-a">{item.a}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
