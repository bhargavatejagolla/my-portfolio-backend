import React, { useCallback, useRef, useState } from 'react';

/**
 * Interactive 3D Liquid-Glass Card (Material 4 Upgraded)
 * - Smooth spring-like micro-3D perspective tilt tracking cursor
 * - Refracting specular diagonal glint & radial caustic highlight
 * - Animated rotating chromatic optical rim on hover
 */
export default function IridescentCard({
  children,
  className = '',
  as: Tag = 'div',
  onClick,
  tiltStrength = 6.5,
  ...props
}) {
  const ref = useRef(null);
  const [transform, setTransform] = useState(
    'perspective(900px) rotateX(0deg) rotateY(0deg) translateZ(0px)'
  );

  const handleMove = useCallback(
    (e) => {
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width;
      const py = (e.clientY - rect.top) / rect.height;

      el.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`);
      el.style.setProperty('--my', `${(py * 100).toFixed(1)}%`);

      const rx = (0.5 - py) * tiltStrength * 2;
      const ry = (px - 0.5) * tiltStrength * 2;
      setTransform(
        `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateZ(8px)`
      );
    },
    [tiltStrength]
  );

  const handleLeave = useCallback(() => {
    setTransform('perspective(900px) rotateX(0deg) rotateY(0deg) translateZ(0px)');
  }, []);

  return (
    <Tag
      ref={ref}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      onClick={onClick}
      style={{
        transform,
        transition:
          'transform 340ms cubic-bezier(0.22, 1, 0.36, 1), border-color 320ms ease, box-shadow 320ms ease',
      }}
      className={`glass-iridescent rounded-2xl will-change-transform ${className}`}
      {...props}
    >
      <div className="relative z-10 h-full">{children}</div>
    </Tag>
  );
}
