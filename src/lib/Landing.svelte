<script lang="ts">
	import Calculator from './Calculator.svelte';
	import { dict, path, SITE, appLinks, type Lang } from './i18n';

	let { lang }: { lang: Lang } = $props();
	let t = $derived(dict[lang]);
	let other: Lang = $derived(lang === 'tr' ? 'en' : 'tr');
	let url = $derived(SITE + path(lang));

	let jsonLd = $derived(
		JSON.stringify([
			{
				'@context': 'https://schema.org',
				'@type': 'WebApplication',
				name: t.title,
				url,
				inLanguage: lang,
				description: t.description,
				applicationCategory: 'FinanceApplication',
				operatingSystem: 'Any',
				isAccessibleForFree: true,
				offers: { '@type': 'Offer', price: '0', priceCurrency: 'TRY' },
				author: { '@type': 'Person', name: 'Cihat Salık', url: 'https://cihat.dev' }
			},
			{
				'@context': 'https://schema.org',
				'@type': 'FAQPage',
				inLanguage: lang,
				mainEntity: t.faq.items.map((f) => ({
					'@type': 'Question',
					name: f.q,
					acceptedAnswer: { '@type': 'Answer', text: f.a }
				}))
			}
		]).replace(/</g, '\\u003c')
	);
</script>

<svelte:head>
	<title>{t.title}</title>
	<meta name="description" content={t.description} />
	<link rel="canonical" href={url} />
	<link rel="alternate" hreflang="tr" href={SITE + path('tr')} />
	<link rel="alternate" hreflang="en" href={SITE + path('en')} />
	<link rel="alternate" hreflang="x-default" href={SITE + path('tr')} />
	<meta property="og:type" content="website" />
	<meta property="og:site_name" content={t.brand} />
	<meta property="og:locale" content={t.ogLocale} />
	<meta property="og:locale:alternate" content={dict[other].ogLocale} />
	<meta property="og:url" content={url} />
	<meta property="og:title" content={t.title} />
	<meta property="og:description" content={t.description} />
	<meta property="og:image" content="{SITE}/og-{lang}.png" />
	<meta property="og:image:width" content="1200" />
	<meta property="og:image:height" content="630" />
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content={t.title} />
	<meta name="twitter:description" content={t.description} />
	<meta name="twitter:image" content="{SITE}/og-{lang}.png" />
	{@html `<script type="application/ld+json">${jsonLd}</script>`}
</svelte:head>

<header class="wrap top">
	<a class="brand" href={path(lang)}>
		<svg width="24" height="24" viewBox="0 0 32 32" aria-hidden="true"><rect width="32" height="32" rx="8" fill="#a3391f" /><g fill="none" stroke="#fbf9f4" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 8v16M11 24h10M8 12h16M8 12l-3 7M8 12l3 7M24 12l-3 7M24 12l3 7" /><path d="M4.5 19h7a3.5 3.5 0 0 1-7 0zM20.5 19h7a3.5 3.5 0 0 1-7 0z" /></g></svg>
		{t.brand}
	</a>
	<nav>
		<a class="hide-sm" href="#hesapla">{t.nav.calc}</a>
		<a class="hide-sm" href="#yontem">{t.nav.how}</a>
		<a class="hide-sm" href="#sorular">{t.nav.faq}</a>
		<a class="lang" href={path(other)} hreflang={other} lang={other}>{t.switchLabel}</a>
	</nav>
</header>

<main>
	<section class="wrap hero">
		<p class="kicker">{t.heroKicker}</p>
		<h1>{t.h1}</h1>
		<p class="lead">{t.lead}</p>
	</section>

	<section class="wrap" id="hesapla" aria-label={t.nav.calc}>
		<Calculator {t} />
	</section>

	<section class="wrap why" aria-labelledby="why">
		<h2 id="why">{t.why.title}</h2>
		<ol>
			{#each t.why.items as item, k}
				<li>
					<span class="idx num">0{k + 1}</span>
					<h3>{item.h}</h3>
					<p>{item.p}</p>
				</li>
			{/each}
		</ol>
	</section>

	<section class="wrap how" id="yontem" aria-labelledby="how">
		<div>
			<h2 id="how">{t.how.title}</h2>
			<p>{t.how.intro}</p>
			<p class="limits">{t.how.limits}</p>
		</div>
		<div class="formulas">
			<table>
				<tbody>
					{#each t.how.rows as [label, formula]}
						<tr><th scope="row">{label}</th><td class="num">{formula}</td></tr>
					{/each}
				</tbody>
			</table>
			<p class="legend num">{t.how.legend}</p>
		</div>
	</section>

	<section class="wrap faq" id="sorular" aria-labelledby="faq">
		<h2 id="faq">{t.faq.title}</h2>
		<div class="qs">
			{#each t.faq.items as f}
				<details>
					<summary>{f.q}</summary>
					<p>{f.a}</p>
				</details>
			{/each}
		</div>
	</section>

	<section class="wrap apps" aria-labelledby="apps">
		<div class="apps-head">
			<h2 id="apps">{t.apps.title}</h2>
			<p>{t.apps.intro}</p>
		</div>
		<ul>
			{#each t.apps.list as app}
				<li>
					<img src="/apps/{app.id}.png" alt="" width="56" height="56" loading="lazy" />
					<div>
						<h3>{app.name}<span>{app.tag}</span></h3>
						<p>{app.p}</p>
						<a href={appLinks[app.id][lang]} rel="noopener">{t.apps.cta}</a>
					</div>
				</li>
			{/each}
		</ul>
		<a class="all" href="https://apps.cihat.dev/{lang === 'tr' ? 'tr/' : ''}">{t.apps.all} →</a>
	</section>
</main>

<footer class="wrap foot">
	<p><a href="https://cihat.dev">{t.footer.by}</a> · {t.footer.note}</p>
	<p>
		<a href="https://kredi.cihat.dev{lang === 'tr' ? '/' : '/en/'}">{lang === 'tr' ? 'Kredi hesaplama' : 'Loan calculator'}</a> ·
		<a href="https://hesapla.cihat.dev{lang === 'tr' ? '/' : '/en/'}">{lang === 'tr' ? 'Diğer hesaplamalar' : 'More calculators'}</a> ·
		<a href="https://github.com/cihat/DeferredFinanceAnalyzer">{t.footer.source}</a> ·
		<a href={path(other)} hreflang={other} lang={other}>{t.switchLabel}</a>
	</p>
</footer>

<style>
	.top {
		display: flex;
		align-items: center;
		justify-content: space-between;
		height: 72px;
	}

	.brand {
		display: inline-flex;
		align-items: center;
		gap: 10px;
		font-weight: 500;
		text-decoration: none;
	}

	nav {
		display: flex;
		gap: 24px;
		font-size: 14px;
	}

	nav a {
		color: var(--ink-2);
		text-decoration: none;
		transition: color 150ms var(--ease);
	}

	nav a:hover {
		color: var(--ink);
	}

	nav .lang {
		color: var(--ink);
		border: 1px solid var(--line-strong);
		border-radius: 8px;
		padding: 4px 12px;
	}

	@media (max-width: 720px) {
		.hide-sm {
			display: none;
		}
	}

	.hero {
		padding-top: 40px;
		padding-bottom: 40px;
		max-width: 1200px;
	}

	.kicker {
		font-size: 14px;
		color: var(--accent-ink);
		font-weight: 500;
	}

	h1 {
		margin-top: 12px;
		max-width: 20ch;
		font-size: clamp(32px, 5vw, 52px);
		line-height: 1.1;
		font-weight: 500;
		letter-spacing: -0.02em;
	}

	.lead {
		margin-top: 20px;
		max-width: 62ch;
		font-size: 18px;
		color: var(--ink-2);
	}

	h2 {
		font-size: clamp(24px, 3vw, 32px);
		line-height: 1.2;
		font-weight: 500;
		letter-spacing: -0.01em;
	}

	.why,
	.how,
	.faq,
	.apps {
		padding-top: 96px;
	}

	.why ol {
		list-style: none;
		padding: 0;
		margin: 32px 0 0;
		display: grid;
		gap: 32px;
	}

	@media (min-width: 860px) {
		.why ol {
			grid-template-columns: repeat(3, 1fr);
		}
	}

	.why li {
		border-top: 1px solid var(--ink);
		padding-top: 16px;
	}

	.idx {
		font-size: 13px;
		color: var(--accent-ink);
	}

	.why h3 {
		margin-top: 8px;
		font-size: 18px;
		font-weight: 500;
	}

	.why p {
		margin-top: 8px;
		color: var(--ink-2);
	}

	.how {
		display: grid;
		gap: 32px;
	}

	@media (min-width: 860px) {
		.how {
			grid-template-columns: 1fr 1fr;
			gap: 48px;
		}
	}

	.how p {
		margin-top: 16px;
		color: var(--ink-2);
		max-width: 60ch;
	}

	.how .limits {
		font-size: 14px;
		color: var(--ink-3);
	}

	.formulas {
		background: var(--surface);
		border: 1px solid var(--line);
		border-radius: 16px;
		padding: 8px 20px 20px;
		align-self: start;
	}

	table {
		width: 100%;
		border-collapse: collapse;
	}

	th,
	td {
		text-align: left;
		padding: 12px 0;
		border-bottom: 1px dashed var(--line-strong);
		vertical-align: top;
	}

	th {
		font-weight: 400;
		font-size: 14px;
		color: var(--ink-2);
		padding-right: 16px;
		width: 40%;
	}

	td {
		font-size: 14px;
	}

	.formulas .legend {
		margin-top: 12px;
		font-size: 12px;
		color: var(--ink-3);
	}

	.qs {
		margin-top: 24px;
		max-width: 800px;
		border-top: 1px solid var(--line-strong);
	}

	details {
		border-bottom: 1px solid var(--line-strong);
	}

	summary {
		cursor: pointer;
		list-style: none;
		padding: 20px 32px 20px 0;
		font-size: 17px;
		font-weight: 500;
		position: relative;
	}

	summary::-webkit-details-marker {
		display: none;
	}

	summary::after {
		content: '+';
		position: absolute;
		right: 4px;
		top: 18px;
		font: 20px var(--mono);
		color: var(--ink-3);
	}

	details[open] summary::after {
		content: '−';
	}

	details p {
		padding: 0 32px 20px 0;
		color: var(--ink-2);
		max-width: 68ch;
	}

	.apps-head p {
		margin-top: 8px;
		color: var(--ink-2);
	}

	.apps ul {
		list-style: none;
		padding: 0;
		margin: 24px 0 0;
		display: grid;
		gap: 16px;
	}

	@media (min-width: 760px) {
		.apps ul {
			grid-template-columns: 1fr 1fr;
		}
	}

	.apps li {
		display: flex;
		gap: 16px;
		align-items: flex-start;
		background: var(--surface);
		border: 1px solid var(--line);
		border-radius: 16px;
		padding: 20px;
	}

	.apps img {
		border-radius: 13px;
		flex: none;
		box-shadow: 0 0 0 1px var(--line);
	}

	.apps h3 {
		font-size: 17px;
		font-weight: 500;
	}

	.apps h3 span {
		display: block;
		font-size: 13px;
		font-weight: 400;
		color: var(--ink-3);
	}

	.apps li p {
		margin-top: 8px;
		font-size: 15px;
		color: var(--ink-2);
	}

	.apps li a {
		display: inline-block;
		margin-top: 12px;
		font-size: 14px;
		font-weight: 500;
		color: var(--accent-ink);
		text-underline-offset: 3px;
	}

	.all {
		display: inline-block;
		margin-top: 16px;
		font-size: 14px;
		color: var(--ink-2);
	}

	.foot {
		margin-top: 96px;
		padding-top: 24px;
		padding-bottom: 40px;
		border-top: 1px solid var(--line);
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
		gap: 12px;
		font-size: 13px;
		color: var(--ink-3);
	}

	.foot a {
		color: var(--ink-2);
	}
</style>
