import { redirect, type Handle } from '@sveltejs/kit';
import { SITE } from '$lib/i18n';

const OLD_HOSTS = new Set(['deferredfinance.cihat.dev', 'finance.cihat.dev', 'deferredfinance.pages.dev']);

export const handle: Handle = async ({ event, resolve }) => {
	if (OLD_HOSTS.has(event.url.host)) redirect(301, SITE + event.url.pathname + event.url.search);
	const lang = event.url.pathname.startsWith('/en') ? 'en' : 'tr';
	return resolve(event, { transformPageChunk: ({ html }) => html.replace('%lang%', lang) });
};
