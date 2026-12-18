import { useEffect, useRef } from 'react';

const STAR_COUNT    = 150;
const DEFAULT_RADIUS = 260;
const HOVER_RADIUS   = 380;
const LERP_SPEED     = 0.06;
const interactiveSelectors = ['a', 'button', 'input', 'textarea', 'select', '[role="button"]'];

const stars = Array.from({ length: STAR_COUNT }, (_, i) => ({
  x: ((i * 137.508) % 100),
  y: ((i * 89.724 + 37) % 100),
  size: 0.5 + (i % 3) * 0.5,
  opacity: 0.15 + ((i * 13) % 5) * 0.12,
}));

const Spotlight = () => {
  const maskRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const rafRef  = useRef(0);

  const mouseRef           = useRef({ x: -200, y: -200 });
  const prevMouseRef       = useRef({ x: -200, y: -200 });
  const currentRadiusRef   = useRef(DEFAULT_RADIUS);
  const targetRadiusRef    = useRef(DEFAULT_RADIUS);
  /* Track last-rendered values so we can skip unchanged frames */
  const lastRenderedRef    = useRef({ x: -9999, y: -9999, r: -1 });

  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
    };
    window.addEventListener('mousemove', onMouseMove);

    const loop = () => {
      const { x, y } = mouseRef.current;
      const target = targetRadiusRef.current;

      /* Step the lerp */
      currentRadiusRef.current += (target - currentRadiusRef.current) * LERP_SPEED;
      const r = currentRadiusRef.current;

      const last = lastRenderedRef.current;
      const movedEnough = Math.abs(x - last.x) > 0.3 || Math.abs(y - last.y) > 0.3;
      const radiusChanged = Math.abs(r - last.r) > 0.1;

      if (movedEnough || radiusChanged) {
        const maskValue = `radial-gradient(circle ${r}px at ${x}px ${y}px, black 0%, transparent 65%)`;
        if (maskRef.current) {
          maskRef.current.style.webkitMaskImage = maskValue;
          maskRef.current.style.maskImage = maskValue;
        }
        if (glowRef.current) {
          glowRef.current.style.background =
            `radial-gradient(circle ${r * 0.65}px at ${x}px ${y}px, rgba(230,57,70,0.1) 0%, transparent 70%)`;
        }
        lastRenderedRef.current = { x, y, r };
      }

      rafRef.current = requestAnimationFrame(loop);
    };
    rafRef.current = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      cancelAnimationFrame(rafRef.current);
    };
  }, []);

  useEffect(() => {
    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && target.closest(interactiveSelectors.join(','))) {
        targetRadiusRef.current = HOVER_RADIUS;
      }
    };

    const handleMouseOut = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && target.closest(interactiveSelectors.join(','))) {
        targetRadiusRef.current = DEFAULT_RADIUS;
      }
    };

    document.addEventListener('mouseover', handleMouseOver);
    document.addEventListener('mouseout', handleMouseOut);

    return () => {
      document.removeEventListener('mouseover', handleMouseOver);
      document.removeEventListener('mouseout', handleMouseOut);
    };
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-[-1] overflow-hidden">
      <div ref={maskRef} className="absolute inset-0 will-change-[mask-image]">
        {stars.map((s, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-white/40"
            style={{
              left: `${s.x}%`,
              top: `${s.y}%`,
              width: `${s.size}px`,
              height: `${s.size}px`,
              opacity: s.opacity,
            }}
          />
        ))}
      </div>

      <div ref={glowRef} className="absolute inset-0 will-change-[background]" />

      <div
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse 120% 100% at 50% 50%, transparent 40%, rgba(5,5,5,0.3) 100%)',
        }}
      />
    </div>
  );
};

export default Spotlight;
