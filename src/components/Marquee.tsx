import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';

type MarqueeProps = {
  children: ReactNode;
  /** Gap between items: px, or any CSS length such as a custom property. */
  gap: number | string;
  /** Scroll speed in px per second. */
  speed?: number;
  className?: string;
  label: string;
};

/**
 * Endless logo strip. One set of items is measured, then repeated until the
 * strip is wider than its container, and the track slides by exactly one set
 * so the loop has no visible seam. Pauses on hover; still for reduced motion.
 */
export function Marquee({ children, gap, speed = 100, className = '', label }: MarqueeProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const setRef = useRef<HTMLUListElement>(null);
  const [setWidth, setSetWidth] = useState(0);
  const [copies, setCopies] = useState(2);

  useEffect(() => {
    const container = containerRef.current;
    const set = setRef.current;
    if (!container || !set) return;
    const measure = () => {
      const width = set.getBoundingClientRect().width;
      if (!width) return;
      setSetWidth(width);
      setCopies(Math.max(2, Math.ceil(container.clientWidth / width) + 1));
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(container);
    observer.observe(set);
    return () => observer.disconnect();
  }, []);

  const style = {
    '--set-width': `${setWidth}px`,
    animation: setWidth ? `marquee-scroll ${setWidth / speed}s linear infinite` : undefined,
  } as CSSProperties;

  return (
    <div ref={containerRef} className={`group overflow-hidden ${className}`} role="region" aria-label={label}>
      <div className="flex w-max flex-nowrap group-hover:[animation-play-state:paused]" style={style}>
        {Array.from({ length: copies }, (_, i) => (
          <ul
            key={i}
            ref={i === 0 ? setRef : undefined}
            aria-hidden={i > 0 ? true : undefined}
            className="flex shrink-0 list-none items-center"
            style={{ gap, paddingRight: gap }}
          >
            {children}
          </ul>
        ))}
      </div>
    </div>
  );
}
