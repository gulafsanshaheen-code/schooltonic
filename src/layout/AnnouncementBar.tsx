import { useEffect, useRef } from 'react';
import { announcement } from '../content/site';

/**
 * Green notice bar above the header. It sits in the page flow (absolutely
 * positioned at the top) and publishes its height as --banner-height, which
 * pads the body and offsets the fixed header until the page is scrolled.
 */
export function AnnouncementBar() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const root = document.documentElement;
    const update = () => root.style.setProperty('--banner-height', `${el.offsetHeight}px`);
    update();
    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => {
      observer.disconnect();
      root.style.removeProperty('--banner-height');
    };
  }, []);

  return (
    <div
      ref={ref}
      className="absolute top-0 left-0 z-[1001] w-full bg-green px-6 py-2.5 text-center text-green-dark"
    >
      <a href={announcement.cta.href} className="group text-black">
        <span className="max-[680px]:hidden">{announcement.text}</span>
        <span className="hidden max-[680px]:inline">{announcement.shortText}</span>
        <span className="ml-3 inline-block rounded-lg bg-green-light px-3 py-[3px] font-heading text-sm font-medium tracking-[-0.01em] text-black transition-colors group-hover:bg-white">
          {announcement.cta.label}
        </span>
      </a>
    </div>
  );
}
