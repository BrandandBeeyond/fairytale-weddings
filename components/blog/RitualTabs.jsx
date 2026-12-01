"use client";
import { useEffect, useRef, useState } from "react";

// Wedding-ritual showcase: photo stage on one side, a numbered stepper on the other.
//  - auto-advances every few seconds, pauses on hover/focus or when scrolled out of view
//  - arrows on the photo, click a step, or use the keyboard arrow keys
//  - no auto-advance for visitors who prefer reduced motion
// The outer wrapper's className is static on purpose, so the scroll-reveal class that
// BlogEnhancer adds to it is never overwritten by a re-render.
const INTERVAL = 6000;

const ICONS = {
  sun: (
    <>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M19.1 4.9L17 7M7 17l-2.1 2.1" />
    </>
  ),
  leaf: (
    <>
      <path d="M5 19C5 10 10 5 19 5c0 9-5 14-14 14z" />
      <path d="M5 19L14 10" />
    </>
  ),
  music: (
    <>
      <path d="M9 18V5l11-2v13" />
      <circle cx="6.5" cy="18" r="2.5" />
      <circle cx="17.5" cy="16" r="2.5" />
    </>
  ),
  flame: (
    <>
      <path d="M12 3c1 3.5 5 5.5 5 10a5 5 0 0 1-10 0c0-2 1-3 2-4 .3 1.2 1 2 2 2.2C10.5 8 11 5.5 12 3z" />
    </>
  ),
  spark: (
    <>
      <path d="M12 3l2 5.5L19.5 10 14 12l-2 5.5L10 12 4.5 10 10 8.5z" />
      <path d="M19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8z" />
    </>
  ),
};

function Icon({ name }) {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {ICONS[name] || ICONS.spark}
    </svg>
  );
}

export default function RitualTabs({ items }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [canAuto, setCanAuto] = useState(false);
  const [seen, setSeen] = useState(false);
  const wrap = useRef(null);
  const n = items.length;

  useEffect(() => {
    setCanAuto(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    const el = wrap.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!canAuto || paused || !seen) return;
    const t = setTimeout(() => setActive((a) => (a + 1) % n), INTERVAL);
    return () => clearTimeout(t);
  }, [active, canAuto, paused, seen, n]);

  const go = (d) => setActive((a) => (a + d + n) % n);
  const onKey = (e) => {
    if (e.key === "ArrowDown" || e.key === "ArrowRight") {
      e.preventDefault();
      go(1);
    } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
      e.preventDefault();
      go(-1);
    }
  };
  const num = (i) => String(i + 1).padStart(2, "0");
  const timed = canAuto && !paused && seen;

  return (
    <div className="tbw-wrap">
      <div
        ref={wrap}
        className="tbw-rituals tbw-reveal"
        style={{ "--ritual-ms": `${INTERVAL}ms` }}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
      >
        <div className="tbw-rituals__stage">
          {items.map((it, i) => (
            <img
              key={it.title}
              className={`tbw-rituals__img${i === active ? " is-on" : ""}`}
              src={it.image}
              alt={it.title}
              loading="lazy"
              decoding="async"
            />
          ))}
          <span className="tbw-rituals__count">
            <b>{num(active)}</b> / {num(n - 1)}
          </span>
          <span className="tbw-rituals__badge">{items[active].title}</span>
          <button type="button" className="tbw-rituals__arrow tbw-rituals__arrow--prev" aria-label="Previous ritual" onClick={() => go(-1)}>
            ‹
          </button>
          <button type="button" className="tbw-rituals__arrow tbw-rituals__arrow--next" aria-label="Next ritual" onClick={() => go(1)}>
            ›
          </button>
        </div>

        <div className="tbw-steps" role="tablist" aria-label="Wedding rituals" onKeyDown={onKey}>
          {items.map((it, i) => (
            <button
              key={it.title}
              type="button"
              role="tab"
              aria-selected={i === active}
              tabIndex={i === active ? 0 : -1}
              className={`tbw-step${i === active ? " is-on" : ""}${i === active && timed ? " is-timed" : ""}`}
              onClick={() => setActive(i)}
            >
              <span className="tbw-step__dot">
                <Icon name={it.icon} />
              </span>
              <span className="tbw-step__body">
                <small>Ritual {num(i)}</small>
                <strong>{it.title}</strong>
                <span className="tbw-step__more">
                  <span>{it.text}</span>
                </span>
              </span>
              <i aria-hidden="true" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
