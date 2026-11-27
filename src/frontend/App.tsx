import { useState } from 'react';
import { SkipoThemeProvider, type WorkspaceRecord } from '@ultrst-armada/floks/ui';
import { LuthOidcGate, type ApplicationOidcAuth } from '@ultrst-armada/floks/auth';
import { WorkspaceGate } from './components/gates/WorkspaceGate.js';
import { FrnlSemanticInputProvider } from '@ultrst-armada/frnlts';
import { luthFetch } from './pages/auth/luthFetch.js';
import MainPage from './pages/main/page.js';

function AuthenticatedUser({ auth }: { auth: ApplicationOidcAuth }) {
  const [selection, setSelection] = useState<{ principalId: string; workspace: WorkspaceRecord } | null>(null);
  const principalId = auth.user?.id;
  // A stale workspace from a previous Luth principal must never be reused.
  const activeWorkspace = principalId === selection?.principalId ? selection?.workspace : null;
  if (!activeWorkspace) return <WorkspaceGate
    userId={principalId} currentUser={auth.user}
    onSelectWorkspace={workspace => {
      if (!principalId) throw new Error('Authenticated workspace principal missing.');
      setSelection({ principalId, workspace });
    }}
    onCreateWorkspace={async input => {
      if (!principalId) throw new Error('Authenticated workspace principal missing.');
      const response = await luthFetch('/api/auth/workspaces', {
        method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(input),
      });
      if (!response.ok) throw Error('WORKSPACE_CREATE_REJECTED');
      const result = await response.json();
      if (!result.workspace?.id) throw Error('WORKSPACE_CREATION_UNVERIFIED');
      setSelection({ principalId, workspace: result.workspace });
    }}
    onLogout={() => { setSelection(null); void auth.signOut(); }}
    appName="ServiceFlow" />;
  return <FrnlSemanticInputProvider value={{ workspace: activeWorkspace.id }}>
    <MainPage><div data-skipo-active-workspace={activeWorkspace.id} /></MainPage>
  </FrnlSemanticInputProvider>;
}

export function App() {
  const [guest, setGuest] = useState(false);
  return <SkipoThemeProvider defaultTheme="dark">
    {guest ? <MainPage><div data-skipo-guest-session="true" /></MainPage> :
      <LuthOidcGate appName="ServiceFlow"
        onContinueAsGuest={() => setGuest(true)}
        authenticatedContent={auth => <AuthenticatedUser auth={auth} />} />}
  </SkipoThemeProvider>;
}
export default App;
