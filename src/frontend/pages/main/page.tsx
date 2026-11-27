import React, { useState } from 'react';
import { frnlPage as FrnlPage } from '../../components/components.js';
import { ModuleUIHost } from '../../components/module-ui/ModuleUIHost.js';

export function MainPage({ children }: { children?: React.ReactNode }) {
  const [immersive, setImmersive] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  return (
    <div data-skipo-main-page="true" data-immersive={immersive}>
      <nav>
        <button type="button" onClick={() => setSettingsOpen((value) => !value)}>Settings</button>
        <button type="button" data-skipo-immersive-toggle="true" onClick={() => setImmersive((value) => !value)}>
          {immersive ? 'Exit immersive' : 'Immersive'}
        </button>
      </nav>
      <FrnlPage showTopBar={!immersive} showBottomBar={!immersive}>
        {settingsOpen ? <div>Settings</div> : children}
      </FrnlPage>
      <ModuleUIHost />
    </div>
  );
}

export default MainPage;
