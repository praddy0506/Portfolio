import Balloons from './os/Balloons';
import Boot, { Shutdown } from './os/Boot';
import Desktop from './os/Desktop';
import { OSProvider, useOS } from './os/store';
import Taskbar from './os/Taskbar';

function Shell() {
  const { state } = useOS();
  return (
    <>
      {state.phase === 'desktop' && (
        <>
          <Desktop />
          <Taskbar />
          {state.balloons > 0 && <Balloons count={state.balloons} />}
        </>
      )}
      {state.phase === 'boot' && <Boot />}
      {state.phase === 'shutdown' && <Shutdown />}
    </>
  );
}

export default function App() {
  return (
    <OSProvider>
      <Shell />
    </OSProvider>
  );
}
