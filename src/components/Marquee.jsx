import './Marquee.css'

export default function Marquee({ items, speed = 32 }) {
  const doubled = [...items, ...items]

  return (
    <div className="marquee" style={{ '--marquee-duration': `${speed}s` }}>
      <ul className="marquee__sr-list sr-only">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>

      <div className="marquee__track" aria-hidden="true">
        {doubled.map((item, i) => (
          <span className="marquee__item" key={`${item}-${i}`}>
            {item}
          </span>
        ))}
      </div>
    </div>
  )
}
