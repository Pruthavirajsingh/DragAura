import './Hero.css'

const FIVE_WS = [
  {
    w: 'Why',
    a: 'A great deal of the knowledge needed to understand modern defence is already public, yet it is scattered, uneven, and organised for no one. So nations still begin from zero. We exist to change that.',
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
    a: 'Now. A young entity, beginning in the open with published research, operated under the Tiesverse Foundation.',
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
          A nation cannot build what it does not understand.
        </h1>
        <p className="hero__sub">
          DragAura is a sovereign, open-source defence-tech intelligence entity.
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
