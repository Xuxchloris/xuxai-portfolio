import { useEffect, useState } from 'react';

const interactiveSelector = 'a, button, [role="button"], input, textarea, select, .border-glow-card';

export default function GlassCursor() {
  const [cursor, setCursor] = useState({
    x: -100,
    y: -100,
    active: false,
    visible: false,
  });

  useEffect(() => {
    const move = (event) => {
      const target = event.target instanceof Element ? event.target : null;
      setCursor({
        x: event.clientX,
        y: event.clientY,
        active: !!target?.closest(interactiveSelector),
        visible: true,
      });
    };

    const leave = () => {
      setCursor((current) => ({ ...current, visible: false }));
    };

    window.addEventListener('pointermove', move);
    window.addEventListener('pointerleave', leave);

    return () => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerleave', leave);
    };
  }, []);

  return (
    <div
      className={`glass-cursor fluid-glass-cursor${cursor.active ? ' is-active' : ''}${cursor.visible ? ' is-visible' : ''}`}
      data-testid="glass-cursor"
      aria-hidden="true"
      style={{
        '--cursor-x': `${cursor.x}px`,
        '--cursor-y': `${cursor.y}px`,
      }}
    />
  );
}
