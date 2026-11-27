'use client';
import React from 'react';
import { LuthOidcGate, type LuthOidcGateProps } from '@ultrst-armada/floks/auth';

/** Compatibility name; Floks owns the complete first-party login. */
export function LuthAuthPage(props: LuthOidcGateProps) {
  return <LuthOidcGate {...props} />;
}
export default LuthAuthPage;
