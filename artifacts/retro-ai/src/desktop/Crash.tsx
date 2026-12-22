import { useEffect, useRef, useState } from 'react';

const corners = [
  [3, 2],
  [23.5, 36],
  [43, 9],
  [62.5, 36],
  [83, 2],
];
const trail = Array.from({ length: 53 }, (_, i) => {
  const leg = Math.min(3, Math.floor(i / 13));
  return corners[leg].map((value, axis) => value + (corners[leg + 1][axis] - value) * (i / 13 - leg));
});

export function Crash({ done, still }: { done: () => void; still: boolean }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [fixing, setFixing] = useState(false);
  useEffect(() => {
    const dialog = ref.current!;
    dialog.showModal();
    return () => dialog.close();
  }, []);
  useEffect(() => {
    if (!fixing) return;
    const timer = setTimeout(done, still ? 0 : 620);
    return () => clearTimeout(timer);
  }, [fixing, still, done]);
  return (
    <dialog
      ref={ref}
      aria-label="This one’s on me"
      onCancel={(e) => {
        e.preventDefault();
        setFixing(true);
      }}
      onKeyDown={(e) => {
        if (e.key.toLowerCase() === 'f') setFixing(true);
      }}
    >
      <div className="crash">
        <div aria-hidden="true" className="trail">
          {trail.map(([x, y], i) => (
            <div
              key={i}
              className="oops raised"
              style={{
                left: `${x}%`,
                top: `${y}cqw`,
                animationName: still ? 'none' : fixing ? 'repair' : 'breakdown',
                animationDelay: `${fixing ? (52 - i) * 11 : i * 22}ms`,
              }}
            >
              <b>
                Oops! <span className="raised">×</span>
              </b>
              <div>
                <strong>×</strong>Error
              </div>
            </div>
          ))}
        </div>
        <p>This one’s on me.</p>
        <button className="raised action" onClick={() => setFixing(true)}>
          <u>F</u>ix it
        </button>
      </div>
    </dialog>
  );
}
