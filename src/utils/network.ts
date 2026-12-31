import { BrowserContext } from '@playwright/test';

const BLOCKED_AD_AND_CONSENT_PATTERNS = [
  'googleads.g.doubleclick.net',
  'pagead2.googlesyndication.com',
  'adservice.google.com',
  'doubleclick.net',
  'googlesyndication.com',
  'googletagmanager.com',
  'consent.google.com',
  'fundingchoicesmessages.google.com',
];

/**
 * Blocks third-party display ads and consent overlay scripts so they cannot
 * obscure buttons or shift page layouts during automated UI runs.
 *
 * Note: This is strictly a test-stability control for a public practice site,
 * never a workaround for real application bugs.
 */
export async function blockAdsAndConsent(context: BrowserContext): Promise<void> {
  await context.route('**/*', (route) => {
    const url = route.request().url();
    if (BLOCKED_AD_AND_CONSENT_PATTERNS.some((pattern) => url.includes(pattern))) {
      return route.abort();
    }
    return route.continue();
  });
}
