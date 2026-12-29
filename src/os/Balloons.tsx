import { useEffect, useMemo, useState } from 'react';
import { PixelIcon } from './pixel';

type B = {
  key: number;
  left: number;
  size: number;
  dur: number;
  delay: number;
  drift: number;
};

const COLORS = ['#d43a3a', '#1084d0', '#e3b341', '#00a060', '#c58af0', '#ff7b40'];

function Batch({ seed }: { seed: number }) {
  const [popped, setPopped] = useState<Set<number>>(new Set());
  const balloons = useMemo<B[]>(() => {
    const rand = (n: number) => {
      // deterministic-ish per batch so re-renders don't teleport balloons
      const x = Math.sin(seed * 997 + n * 131) * 10000;
      return x - Math.floor(x);
    };
    return Array.from({ length: 12 }, (_, i) => ({
      key: seed * 100 + i,
      left: 4 + rand(i) * 88,
      size: 42 + Math.floor(rand(i + 50) * 46),
      dur: 6 + rand(i + 100) * 5,
      delay: rand(i + 150) * 3.2,
      drift: (rand(i + 200) - 0.5) * 120,
    }));
  }, [seed]);

  return (
    <>
      {balloons.map((b) =>
        popped.has(b.key) ? null : (
          <button
            key={b.key}
            className="balloon"
            aria-label="Pop balloon"
            onClick={() => setPopped((p) => new Set(p).add(b.key))}
            style={{
              left: `${b.left}%`,
              width: b.size,
              animationDuration: `${b.dur}s`,
              animationDelay: `${b.delay}s`,
              ['--drift' as string]: `${b.drift}px`,
            }}
          >
            <span style={{ color: COLORS[b.key % COLORS.length], display: 'block', lineHeight: 0 }}>
              <PixelIcon name="balloon" size={b.size} />
            </span>
          </button>
        ),
      )}
    </>
  );
}

export default function Balloons({ count }: { count: number }) {
  const [batches, setBatches] = useState<number[]>([]);
  useEffect(() => {
    if (count > 0) setBatches((b) => [...b, count]);
  }, [count]);
  return (
    <div className="balloon-layer" aria-hidden={false}>
      {batches.map((s) => (
        <Batch key={s} seed={s} />
      ))}
    </div>
  );
}
