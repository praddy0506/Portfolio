import { useState } from 'react';
import { PixelIcon } from '../os/pixel';

export default function Trash() {
  const [items, setItems] = useState<string[]>([]);
  const [last, setLast] = useState<string | null>(null);

  const seed = () => {
    const junk = ['old_portfolio_v1.html', 'todo_FINAL_final2.txt', 'regrets.dll', 'side_project_ideas.bak'];
    setItems(junk);
    setLast(null);
  };

  const empty = () => {
    if (items.length === 0) return;
    setLast(items[items.length - 1]);
    setItems([]);
  };

  const restore = () => {
    if (last) {
      setItems((i) => [...i, last]);
      setLast(null);
    }
  };

  return (
    <>
      <div className="app-content" style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
        {items.length === 0 ? (
          <div style={{ flex: 1, display: 'grid', placeItems: 'center', textAlign: 'center', color: '#555' }}>
            <div>
              <PixelIcon name={last ? 'trash-full' : 'trash'} size={48} />
              <p style={{ marginTop: 10, fontSize: 13 }}>
                {last ? `${last} was just deleted. Regrets?` : 'The Recycle Bin is empty. Suspiciously empty.'}
              </p>
              <div style={{ display: 'flex', gap: 8, justifyContent: 'center', marginTop: 10 }}>
                <button className="btn95" style={{ minHeight: 30, fontSize: 12 }} onClick={seed}>
                  Fill with junk
                </button>
                {last && (
                  <button className="btn95" style={{ minHeight: 30, fontSize: 12 }} onClick={restore}>
                    Restore last file
                  </button>
                )}
              </div>
            </div>
          </div>
        ) : (
          <div style={{ flex: 1 }}>
            <ul style={{ margin: 0, padding: 0, listStyle: 'none' }}>
              {items.map((f) => (
                <li
                  key={f}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                    padding: '6px 4px',
                    fontSize: 13,
                    borderBottom: '1px solid var(--light)',
                  }}
                >
                  <PixelIcon name="file" size={20} /> {f}
                </li>
              ))}
            </ul>
            <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
              <button className="btn95" style={{ minHeight: 30, fontSize: 12 }} onClick={empty}>
                Empty Recycle Bin
              </button>
            </div>
          </div>
        )}
      </div>
      <div className="statusbar">
        <div className="sb-cell">{items.length} object{items.length === 1 ? '' : 's'}</div>
        <div className="sb-cell" style={{ flex: '0 0 90px' }}>
          {last ? '1 recoverable' : '0 recoverable'}
        </div>
      </div>
    </>
  );
}
