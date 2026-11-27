import React from 'react';
import { LuthAuthPage } from './LuthAuthPage.js';
import type { LuthOidcGateProps } from '@ultrst-armada/floks/auth';

export function AuthPage(props: Omit<LuthOidcGateProps, 'appName'>) {
  return <LuthAuthPage appName="ServiceFlow" {...props} />;
}
export default AuthPage;
