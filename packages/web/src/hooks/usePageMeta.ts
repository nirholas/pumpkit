// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2025-2026 nirholas (nichxbt)
// Part of PumpKit — https://github.com/nirholas/pumpkit

import { useEffect } from 'react';
import { findDoc, findTutorial } from '../lib/content';

const SITE_ORIGIN = 'https://pumpk.it';
const HOME_TITLE = 'PumpKit: open-source PumpFun Telegram bot framework for Solana';

const STATIC_TITLES: Record<string, string> = {
  '/dashboard': 'Live PumpFun token feed',
  '/create': 'How tokens launch on PumpFun',
  '/docs': 'Documentation',
  '/docs/browse': 'All guides and reference docs',
  '/tutorials': 'Tutorials',
  '/packages': 'Packages',
};

/** Page title for a route. Document pages use the same titles the docs list shows. */
export function titleForPath(pathname: string): string {
  if (pathname === '/') return HOME_TITLE;
  const doc = pathname.match(/^\/docs\/browse\/([^/]+)$/);
  if (doc) {
    const entry = findDoc(decodeURIComponent(doc[1]!));
    if (entry) return `${entry.title} (PumpKit docs)`;
  }
  const tutorial = pathname.match(/^\/tutorials\/([^/]+)$/);
  if (tutorial) {
    const entry = findTutorial(decodeURIComponent(tutorial[1]!));
    if (entry) return `${entry.title} (PumpKit tutorial)`;
  }
  const label = STATIC_TITLES[pathname];
  return label ? `${label} (PumpKit)` : 'Page not found (PumpKit)';
}

/**
 * Keeps document.title and the canonical link in step with the client-side
 * route, so every page of the single-page site declares its own URL instead
 * of inheriting the home page's.
 */
export function usePageMeta(pathname: string): void {
  useEffect(() => {
    document.title = titleForPath(pathname);
    const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (canonical) {
      const clean = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;
      canonical.href = `${SITE_ORIGIN}${clean}`;
    }
  }, [pathname]);
}
