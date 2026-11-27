import './Hero.css'

const FIVE_WS = [
  {
    w: 'Why',
    a: 'Because the knowledge already exists, but it is scattered, uneven, and hard to use. DragAura brings it into a form that can actually guide action.',
  },
  {
    w: 'What',
    a: 'We study, from open and declassified sources only, the capabilities that shape modern conflict and how the systems behind them are engineered.',
  },
  {
    w: 'Who',
    a: 'For the analysts, engineers, manufacturers, and governments who must understand defence and build their own.',
  },
  {
    w: 'When',
    a: 'Now. The work is live, with research beginning to take shape in public.',
  },
  {
    w: 'Where',
    a: 'From the open record of the entire world, organised and made usable for those who must act on it.',
  },
]

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero__inner">
        <h1 className="hero__title">
          We wish the world didn&apos;t require defence technology.
        </h1>
        <p className="hero__sub">
          Since it does,{' '}
          <mark className="hero__highlight">
            we believe nations should understand it deeply.
          </mark>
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
