import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

function draw(ctx: CanvasRenderingContext2D, mode: string, t: number) {
  const { width, height } = ctx.canvas;
  ctx.fillStyle = '#050615';
  ctx.fillRect(0, 0, width, height);
  for (let i = 0; i < 85; i++) {
    ctx.fillStyle = i % 3 ? '#6a789c' : 'white';
    ctx.fillRect((i * 237) % width, (i * i * 113) % height, 1.6, 1.6);
  }
  for (let i = 0; i < 36; i++) {
    const a = i / 36;
    ctx.strokeStyle = `hsl(${(a * 210 + 170 + t * 16) % 360} 100% 68%)`;
    ctx.lineWidth = 1.45;
    ctx.beginPath();
    for (let j = 0; j <= 80; j++) {
      const u = (j * Math.PI) / 40;
      let x, y;
      if (mode === 'Waves') {
        x = (j - 40) / 42;
        y = 0.48 * Math.sin(5 * x + 3 * a + t) * Math.cos(x * 2 + a + t * 0.4) + a - 0.5;
      } else if (mode === 'Orbit') {
        const b = a * Math.PI + t / 3;
        x = 0.56 * Math.cos(u) * Math.cos(b) - 0.24 * Math.sin(u) * Math.sin(b);
        y = 0.96 * Math.cos(u) * Math.sin(b) + 0.42 * Math.sin(u) * Math.cos(b);
      } else {
        const b = a * 2 * Math.PI + t / 2;
        x = 0.4 * Math.cos(b) + 0.42 * Math.cos(u);
        y = 0.28 * Math.sin(b * 2 + t / 3) + 0.55 * Math.sin(u + b + 0.4 * Math.sin(t));
      }
      ctx.lineTo(((x + 1) * width) / 2, ((y + 1) * height) / 2);
    }
    ctx.stroke();
  }
}

export function Plotter({ paused, tethered }: { paused: boolean; tethered: boolean }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const thread = useRef<SVGSVGElement>(null);
  const elapsed = useRef(0);
  const [mode, setMode] = useState('Plotter');
  const [stopped, setStopped] = useState(false);
  useEffect(() => {
    const screen = canvas.current!;
    const ctx = screen.getContext('2d')!;
    const target = document.getElementById('win-about');
    const path = thread.current?.querySelector('path');
    const dot = thread.current?.querySelector('rect');
    let frame = 0,
      last = performance.now();
    draw(ctx, mode, elapsed.current);
    function tick(now: number) {
      frame = requestAnimationFrame(tick);
      if (now - last < 32) return;
      elapsed.current += Math.min(100, now - last) / 1000;
      last = now;
      const t = elapsed.current;
      draw(ctx, mode, t);
      if (!path || !dot || !target) return;
      const a = screen.getBoundingClientRect(),
        b = target.getBoundingClientRect();
      const vertical = a.top >= b.bottom;
      const overlaps = !vertical && a.left < b.right && a.right > b.left && a.bottom > b.top;
      thread.current!.style.visibility = overlaps ? 'hidden' : 'visible';
      const x = vertical ? a.x + a.width * 0.7 : a.left,
        y = vertical ? a.top : a.y + a.height * 0.45;
      const progress = Math.min(1, Math.max(0, (t - 2) / 1.4));
      const endX = x + ((vertical ? b.right - 24 : b.right) - x) * progress;
      const endY = y + ((vertical ? b.bottom : b.bottom - 26) - y) * progress;
      const sway = progress * (vertical ? 10 : 22 + 12 * Math.sin(t * 2));
      const midX = (x + endX) / 2,
        midY = (y + endY) / 2;
      path.setAttribute(
        'd',
        vertical
          ? `M${x},${y} Q${midX},${midY + Math.sin(t * 2) * 14} ${endX},${endY}`
          : `M${x},${y} C${midX + sway},${y + sway} ${midX - sway},${midY + sway * 2} ${endX},${endY}`,
      );
      dot.setAttribute('x', String(endX - 4));
      dot.setAttribute('y', String(endY - 4));
    }
    if (!paused && !stopped) frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [paused, stopped, tethered, mode]);
  return (
    <div className="saver">
      <div className="screen inset">
        <canvas ref={canvas} width="480" height="280" aria-label="Animated screen saver" />
      </div>
      <div className="saver-controls">
        <select
          className="inset"
          value={mode}
          aria-label="Screen saver"
          onChange={(e) => setMode(e.target.value)}
        >
          {['Plotter', 'Orbit', 'Waves'].map((name) => (
            <option key={name} value={name}>
              {name}.scr
            </option>
          ))}
        </select>
        <button className="raised" disabled={paused} onClick={() => setStopped(!stopped)}>
          {paused || stopped ? 'Play' : 'Pause'}
        </button>
      </div>
      {tethered &&
        !paused &&
        !stopped &&
        createPortal(
          <svg ref={thread} className="thread" aria-hidden="true">
            <path stroke="#72fff5" strokeWidth="2" fill="none" />
            <rect x="-10" y="-10" width="8" height="8" stroke="#001b31" fill="#fffe66" />
          </svg>,
          document.body,
        )}
    </div>
  );
}
