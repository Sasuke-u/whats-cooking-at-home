import { useEffect, useRef, type ReactNode } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface TiltPanelProps {
  children: ReactNode;
  className?: string;
}

/**
 * Scroll-linked 3D perspective tilt that settles flat as the panel enters view.
 * Uses lighter motion on mobile and disables transforms entirely when reduced motion is preferred.
 */
export function TiltPanel({ children, className = '' }: TiltPanelProps) {
  const outerRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const outer = outerRef.current;
    const inner = innerRef.current;
    if (!outer || !inner) return;

    const mm = gsap.matchMedia();

    mm.add(
      {
        desktop: '(min-width: 768px) and (prefers-reduced-motion: no-preference)',
        mobile: '(max-width: 767px) and (prefers-reduced-motion: no-preference)',
        reduce: '(prefers-reduced-motion: reduce)',
      },
      (context) => {
        const { desktop, mobile } = context.conditions as {
          desktop: boolean;
          mobile: boolean;
          reduce: boolean;
        };

        if (!desktop && !mobile) {
          gsap.set(inner, { clearProps: 'transform,opacity' });
          return;
        }

        gsap.fromTo(
          inner,
          desktop
            ? { rotateX: 9, y: 40, scale: 0.975, opacity: 0.86 }
            : { rotateX: 4, y: 20, scale: 0.99, opacity: 0.92 },
          {
            rotateX: 0,
            y: 0,
            scale: 1,
            opacity: 1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: outer,
              start: 'top 92%',
              end: desktop ? 'top 38%' : 'top 52%',
              scrub: desktop ? 0.65 : 0.45,
            },
          },
        );
      },
    );

    return () => {
      mm.revert();
    };
  }, []);

  return (
    <div
      ref={outerRef}
      className={className}
      style={{ perspective: '1200px' }}
    >
      <div
        ref={innerRef}
        style={{
          transformOrigin: 'center top',
          willChange: 'transform',
        }}
      >
        {children}
      </div>
    </div>
  );
}
