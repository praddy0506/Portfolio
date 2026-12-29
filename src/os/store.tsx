import React, {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useReducer,
} from 'react';
import { APPS, type AppId } from './data';

export type WinState = {
  id: AppId;
  x: number;
  y: number;
  w: number;
  h: number;
  z: number;
  min: boolean;
  max: boolean;
};

type OSState = {
  phase: 'boot' | 'desktop' | 'shutdown';
  windows: WinState[];
  active: AppId | null;
  zCounter: number;
  balloons: number;
  startOpen: boolean;
};

type Action =
  | { type: 'PHASE'; phase: OSState['phase'] }
  | { type: 'OPEN'; id: AppId; vw: number; vh: number }
  | { type: 'CLOSE'; id: AppId }
  | { type: 'FOCUS'; id: AppId }
  | { type: 'MINIMIZE'; id: AppId }
  | { type: 'TOGGLE_MAX'; id: AppId }
  | { type: 'MOVE'; id: AppId; x: number; y: number }
  | { type: 'RESIZE'; id: AppId; w: number; h: number }
  | { type: 'BALLOONS' }
  | { type: 'START'; open: boolean };

function cascade(i: number) {
  return { x: 64 + i * 28, y: 40 + i * 26 };
}

function reducer(s: OSState, a: Action): OSState {
  switch (a.type) {
    case 'PHASE':
      return { ...s, phase: a.phase, startOpen: false };
    case 'START':
      return { ...s, startOpen: a.open };
    case 'BALLOONS':
      return { ...s, balloons: s.balloons + 1, startOpen: false };
    case 'OPEN': {
      const existing = s.windows.find((w) => w.id === a.id);
      const z = s.zCounter + 1;
      if (existing) {
        return {
          ...s,
          zCounter: z,
          active: a.id,
          startOpen: false,
          windows: s.windows.map((w) =>
            w.id === a.id ? { ...w, min: false, z: z } : w,
          ),
        };
      }
      const def = APPS[a.id];
      const n = s.windows.length;
      const pos = cascade(n);
      const w = Math.min(def.width, a.vw - 16);
      const h = Math.min(def.height, a.vh - 16);
      const win: WinState = {
        id: a.id,
        x: Math.max(8, Math.min(pos.x, a.vw - w - 8)),
        y: Math.max(8, Math.min(pos.y, a.vh - h - 8)),
        w,
        h,
        z: z,
        min: false,
        // Phones have no room for floating windows: open them full screen.
        max: a.vw <= 640 || a.vh <= 480,
      };
      return {
        ...s,
        zCounter: z,
        active: a.id,
        startOpen: false,
        windows: [...s.windows, win],
      };
    }
    case 'CLOSE':
      return {
        ...s,
        windows: s.windows.filter((w) => w.id !== a.id),
        active: s.active === a.id ? null : s.active,
      };
    case 'FOCUS': {
      // Already focused: keep the same state so nothing re-renders.
      if (s.active === a.id && !s.startOpen && s.windows.some((w) => w.id === a.id && !w.min)) return s;
      const z = s.zCounter + 1;
      return {
        ...s,
        zCounter: z,
        active: a.id,
        startOpen: false,
        windows: s.windows.map((w) => (w.id === a.id ? { ...w, z: z, min: false } : w)),
      };
    }
    case 'MINIMIZE': {
      const z = s.zCounter + 1;
      return {
        ...s,
        zCounter: z,
        active: s.active === a.id ? null : s.active,
        windows: s.windows.map((w) => (w.id === a.id ? { ...w, min: true, z: z } : w)),
      };
    }
    case 'TOGGLE_MAX': {
      const z = s.zCounter + 1;
      return {
        ...s,
        zCounter: z,
        active: a.id,
        windows: s.windows.map((w) => {
          if (w.id !== a.id) return w;
          return { ...w, max: !w.max, z: z };
        }),
      };
    }
    case 'MOVE':
      return {
        ...s,
        windows: s.windows.map((w) => (w.id === a.id ? { ...w, x: a.x, y: a.y } : w)),
      };
    case 'RESIZE':
      return {
        ...s,
        windows: s.windows.map((w) =>
          w.id === a.id ? { ...w, w: a.w, h: a.h } : w,
        ),
      };
  }
}

type OSCtx = {
  state: OSState;
  openApp: (id: AppId) => void;
  closeApp: (id: AppId) => void;
  focusApp: (id: AppId) => void;
  minimizeApp: (id: AppId) => void;
  toggleMax: (id: AppId) => void;
  moveWin: (id: AppId, x: number, y: number) => void;
  resizeWin: (id: AppId, w: number, h: number) => void;
  setPhase: (p: OSState['phase']) => void;
  launchBalloons: () => void;
  toggleStart: (open?: boolean) => void;
};

const Ctx = createContext<OSCtx | null>(null);

export function OSProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(reducer, {
    phase: 'boot',
    windows: [],
    active: null,
    zCounter: 0,
    balloons: 0,
    startOpen: false,
  });

  const openApp = useCallback((id: AppId) => {
    dispatch({ type: 'OPEN', id, vw: window.innerWidth, vh: window.innerHeight - 44 });
  }, []);
  const closeApp = useCallback((id: AppId) => dispatch({ type: 'CLOSE', id }), []);
  const focusApp = useCallback((id: AppId) => dispatch({ type: 'FOCUS', id }), []);
  const minimizeApp = useCallback((id: AppId) => dispatch({ type: 'MINIMIZE', id }), []);
  const toggleMax = useCallback((id: AppId) => dispatch({ type: 'TOGGLE_MAX', id }), []);
  const moveWin = useCallback(
    (id: AppId, x: number, y: number) => dispatch({ type: 'MOVE', id, x, y }),
    [],
  );
  const resizeWin = useCallback(
    (id: AppId, w: number, h: number) => dispatch({ type: 'RESIZE', id, w, h }),
    [],
  );
  const setPhase = useCallback((p: OSState['phase']) => dispatch({ type: 'PHASE', phase: p }), []);
  const launchBalloons = useCallback(() => dispatch({ type: 'BALLOONS' }), []);
  const toggleStart = useCallback((open?: boolean) => {
    dispatch({ type: 'START', open: open ?? true });
  }, []);

  const value = useMemo(
    () => ({
      state,
      openApp,
      closeApp,
      focusApp,
      minimizeApp,
      toggleMax,
      moveWin,
      resizeWin,
      setPhase,
      launchBalloons,
      toggleStart,
    }),
    [
      state,
      openApp,
      closeApp,
      focusApp,
      minimizeApp,
      toggleMax,
      moveWin,
      resizeWin,
      setPhase,
      launchBalloons,
      toggleStart,
    ],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useOS(): OSCtx {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('useOS outside provider');
  return ctx;
}

export function useViewport() {
  if (typeof window === 'undefined') return { w: 1280, h: 800 };
  return { w: window.innerWidth, h: window.innerHeight - 44 };
}
