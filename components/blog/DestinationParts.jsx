// Extra server-side building blocks used by the Destination Weddings page.

// Full-width photo band with a heading on top (parallax in supporting browsers, plain image elsewhere).
export function Band({ image, alt, eyebrow, title }) {
  return (
    <section className="tbw-band">
      <img className="tbw-band__img" src={image} alt={alt} loading="lazy" decoding="async" />
      <div className="tbw-wrap tbw-band__inner tbw-reveal">
        {eyebrow && <span className="tbw-eyebrow">{eyebrow}</span>}
        <h2>{title}</h2>
      </div>
    </section>
  );
}

export function CheckList({ title, items }) {
  return (
    <>
      {title && <p className="tbw-checks-title">{title}</p>}
      <ul className="tbw-checks">
        {items.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>
    </>
  );
}

export function Chips({ title, items }) {
  return (
    <>
      {title && <p className="tbw-checks-title">{title}</p>}
      <ul className="tbw-chips">
        {items.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>
    </>
  );
}

// Stylised (not to scale) diagram: guests' cities -> Igatpuri. Directions are roughly right.
const HOME = { x: 300, y: 130 };
const CITIES = [
  { name: "Nashik", x: 430, y: 50, anchor: "end" },
  { name: "Thane", x: 120, y: 190, anchor: "start" },
  { name: "Mumbai", x: 70, y: 255, anchor: "start" },
  { name: "Navi Mumbai", x: 130, y: 318, anchor: "start" },
  { name: "Pune", x: 360, y: 320, anchor: "end" },
];
export function RouteMap({ home = "Touchwood Bliss, Igatpuri" }) {
  return (
    <div className="tbw-route">
      <svg viewBox="0 0 500 360" role="img" aria-label={`Cities from which ${home} is easily reachable`}>
        {CITIES.map((c) => (
          <path
            key={c.name}
            className="tbw-route__line"
            d={`M ${c.x} ${c.y} Q ${(c.x + HOME.x) / 2 + (c.y < HOME.y ? 20 : -20)} ${(c.y + HOME.y) / 2 + 20} ${HOME.x} ${HOME.y}`}
          />
        ))}
        {CITIES.map((c) => (
          <g key={c.name} className="tbw-route__city">
            <circle cx={c.x} cy={c.y} r="9" />
            <text x={c.x + (c.anchor === "end" ? -16 : 16)} y={c.y + 5} textAnchor={c.anchor}>
              {c.name}
            </text>
          </g>
        ))}
        <g className="tbw-route__home">
          <circle className="ring" cx={HOME.x} cy={HOME.y} r="16" />
          <circle className="core" cx={HOME.x} cy={HOME.y} r="12" />
          <text x={HOME.x} y={HOME.y - 24} textAnchor="middle">
            Igatpuri
          </text>
        </g>
      </svg>
      <p className="tbw-route__note">Illustration only, not to scale.</p>
    </div>
  );
}
