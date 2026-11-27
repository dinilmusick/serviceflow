import React, { useState } from 'react';
import ThemesTab from './tabs/themes/page.js';
import AccountsTab from './tabs/accounts/page.js';

export default function SettingsPage() {
  const [tab, setTab] = useState<'themes' | 'accounts'>('themes');
  return <div><nav><button onClick={() => setTab('themes')}>Themes</button><button onClick={() => setTab('accounts')}>Accounts</button></nav>{tab === 'themes' ? <ThemesTab /> : <AccountsTab />}</div>;
}
