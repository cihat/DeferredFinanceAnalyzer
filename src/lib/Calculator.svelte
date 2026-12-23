<script lang="ts">
	import { compare, MIN_DELIVERY_MONTH, type Inputs } from './finance';
	import type { Dict } from './i18n';

	let { t }: { t: Dict } = $props();

	let p: Inputs = $state({
		price: 2_000_000,
		loanRate: 2.5,
		loanTerm: 60,
		tfsTerm: 60,
		tfsFee: 160_000,
		deliveryMonth: 24,
		inflation: 2,
		priceGrowth: 2,
		rent: 0
	});

	const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

	let safe = $derived<Inputs>({
		price: Math.max(1, p.price || 0),
		loanRate: clamp(p.loanRate || 0, 0, 100),
		loanTerm: clamp(Math.round(p.loanTerm || 1), 1, 360),
		tfsTerm: clamp(Math.round(p.tfsTerm || MIN_DELIVERY_MONTH), MIN_DELIVERY_MONTH, 360),
		tfsFee: Math.max(0, p.tfsFee || 0),
		deliveryMonth: clamp(
			Math.round(p.deliveryMonth || MIN_DELIVERY_MONTH),
			MIN_DELIVERY_MONTH,
			clamp(Math.round(p.tfsTerm || MIN_DELIVERY_MONTH), MIN_DELIVERY_MONTH, 360)
		),
		inflation: clamp(p.inflation || 0, 0, 100),
		priceGrowth: clamp(p.priceGrowth || 0, 0, 100),
		rent: Math.max(0, p.rent || 0)
	});

	let r = $derived(compare(safe));

	let money = $derived(
		new Intl.NumberFormat(t.locale, { style: 'currency', currency: 'TRY', currencyDisplay: 'narrowSymbol', maximumFractionDigits: 0 })
	);
	let compact = $derived(
		new Intl.NumberFormat(t.locale, {
			style: 'currency',
			currency: 'TRY',
			currencyDisplay: 'narrowSymbol',
			notation: 'compact',
			maximumFractionDigits: 1
		})
	);
	const fmt = (v: number) => money.format(Math.round(v));

	let feeShare = $derived(
		new Intl.NumberFormat(t.locale, { maximumFractionDigits: 1 }).format((safe.tfsFee / safe.price) * 100)
	);

	let breakEvenText = $derived(
		r.breakEvenMonth === null
			? t.result.breakEvenNone
			: r.breakEvenMonth === safe.tfsTerm
				? t.result.breakEvenAll
				: t.result.breakEven(r.breakEvenMonth)
	);

	const W = 640;
	const H = 260;
	const pad = { l: 64, r: 16, t: 20, b: 32 };

	let chart = $derived.by(() => {
		const values = [...r.curve.map((c) => c.tfs), r.loan.realTotal];
		const lo = Math.min(...values);
		const hi = Math.max(...values);
		const span = hi - lo || hi * 0.1 || 1;
		const y0 = lo - span * 0.12;
		const y1 = hi + span * 0.12;
		const first = MIN_DELIVERY_MONTH;
		const last = Math.max(first + 1, safe.tfsTerm);
		const x = (m: number) => pad.l + ((m - first) / (last - first)) * (W - pad.l - pad.r);
		const y = (v: number) => pad.t + (1 - (v - y0) / (y1 - y0)) * (H - pad.t - pad.b);
		const line = r.curve.map((c, k) => `${k ? 'L' : 'M'}${x(c.month).toFixed(1)},${y(c.tfs).toFixed(1)}`).join('');
		const ticks = [0, 0.5, 1].map((f) => y0 + (y1 - y0) * (0.12 + f * 0.76));
		const step = last - first > 48 ? 12 : 6;
		const months: number[] = [];
		for (let m = Math.ceil(first / step) * step; m <= last; m += step) months.push(m);
		const sel = r.curve.find((c) => c.month === safe.deliveryMonth) ?? r.curve[0];
		const winX = r.breakEvenMonth ? x(r.breakEvenMonth) : pad.l;
		return { x, y, line, ticks, months, sel, first, last, winX };
	});

	function pick(e: PointerEvent) {
		if (e.type === 'pointermove' && e.buttons !== 1) return;
		const svg = e.currentTarget as SVGSVGElement;
		const box = svg.getBoundingClientRect();
		const vx = ((e.clientX - box.left) / box.width) * W;
		const f = (vx - pad.l) / (W - pad.l - pad.r);
		p.deliveryMonth = clamp(Math.round(chart.first + f * (chart.last - chart.first)), MIN_DELIVERY_MONTH, safe.tfsTerm);
	}
</script>

<div class="calc">
	<form class="inputs" onsubmit={(e) => e.preventDefault()}>
		<fieldset>
			<legend>{t.form.general}</legend>
			<label class="field">
				<span>{t.form.price}</span>
				<span class="control"><input type="number" inputmode="numeric" min="0" step="10000" bind:value={p.price} /><i>₺</i></span>
			</label>
			<p class="hint num">{fmt(safe.price)}</p>
			<div class="pair">
				<label class="field">
					<span>{t.form.inflation}</span>
					<span class="control"><input type="number" inputmode="decimal" min="0" step="0.1" bind:value={p.inflation} /><i>%</i></span>
				</label>
				<label class="field">
					<span>{t.form.priceGrowth}</span>
					<span class="control"><input type="number" inputmode="decimal" min="0" step="0.1" bind:value={p.priceGrowth} /><i>%</i></span>
				</label>
			</div>
			<p class="hint">{t.form.inflationHint}. {t.form.priceGrowthHint}.</p>
		</fieldset>

		<fieldset>
			<legend><span class="key loan"></span>{t.form.loan}</legend>
			<div class="pair">
				<label class="field">
					<span>{t.form.loanRate}</span>
					<span class="control"><input type="number" inputmode="decimal" min="0" step="0.01" bind:value={p.loanRate} /><i>%</i></span>
				</label>
				<label class="field">
					<span>{t.form.loanTerm}</span>
					<span class="control"><input type="number" inputmode="numeric" min="1" step="1" bind:value={p.loanTerm} /><i>{t.form.monthShort}</i></span>
				</label>
			</div>
		</fieldset>

		<fieldset>
			<legend><span class="key tfs"></span>{t.form.tfs}</legend>
			<div class="pair">
				<label class="field">
					<span>{t.form.tfsTerm}</span>
					<span class="control"><input type="number" inputmode="numeric" min={MIN_DELIVERY_MONTH} step="1" bind:value={p.tfsTerm} /><i>{t.form.monthShort}</i></span>
				</label>
				<label class="field">
					<span>{t.form.tfsFee}</span>
					<span class="control"><input type="number" inputmode="numeric" min="0" step="1000" bind:value={p.tfsFee} /><i>₺</i></span>
				</label>
			</div>
			<p class="hint">{t.form.feeShare(feeShare)}</p>
			<label class="field">
				<span class="row"><span>{t.form.delivery}</span><span class="stamp num">{safe.deliveryMonth}. {t.form.monthShort}</span></span>
				<input class="range" type="range" min={MIN_DELIVERY_MONTH} max={safe.tfsTerm} step="1" bind:value={p.deliveryMonth} />
			</label>
			<p class="hint">{t.form.deliveryHint}</p>
			<label class="field">
				<span>{t.form.rent}</span>
				<span class="control"><input type="number" inputmode="numeric" min="0" step="1000" bind:value={p.rent} /><i>₺</i></span>
			</label>
			<p class="hint">{t.form.rentHint}</p>
		</fieldset>
	</form>

	<div class="results" aria-live="polite">
		<div class="verdict" class:tfs={r.winner === 'tfs'}>
			<p class="eyebrow">{t.result.title} · {t.result.atMonth(safe.deliveryMonth)}</p>
			<p class="winner">{t.result.cheaper[r.winner]}</p>
			<p class="amount num">{fmt(r.realDifference)}</p>
			<p class="by">{t.result.by}</p>
			<p class="breakeven">{breakEvenText}</p>
		</div>

		<div class="ledger">
			<div class="col">
				<h3><span class="key loan"></span>{t.result.loanCol}</h3>
				<dl>
					<div><dt>{t.result.installment}</dt><dd class="num">{fmt(r.loan.installment)}</dd></div>
					<div><dt>{t.result.interest}</dt><dd class="num">{fmt(r.loan.interest)}</dd></div>
					<div class="paper"><dt>{t.result.paper}</dt><dd class="num">{fmt(r.loan.nominalTotal)}</dd></div>
					<div class="total"><dt>{t.result.real}</dt><dd class="num">{fmt(r.loan.realTotal)}</dd></div>
				</dl>
			</div>
			<div class="col">
				<h3><span class="key tfs"></span>{t.result.tfsCol}</h3>
				<dl>
					<div><dt>{t.result.installment}</dt><dd class="num">{fmt(r.tfs.installment)}</dd></div>
					<div><dt>{t.result.fee}</dt><dd class="num">{fmt(safe.tfsFee)}</dd></div>
					<div class="paper"><dt>{t.result.paper}</dt><dd class="num">{fmt(r.tfs.nominalTotal)}</dd></div>
					<div><dt>{t.result.realInstallments}</dt><dd class="num">{fmt(r.tfs.realInstallments)}</dd></div>
					<div>
						<dt>{t.result.gap}<small>{t.result.gapNote(fmt(r.tfs.priceAtDelivery))}</small></dt>
						<dd class="num">{fmt(r.tfs.realPriceGap)}</dd>
					</div>
					{#if safe.rent > 0}
						<div><dt>{t.result.rentLine}</dt><dd class="num">{fmt(r.tfs.realRent)}</dd></div>
					{/if}
					<div class="total"><dt>{t.result.real}</dt><dd class="num">{fmt(r.tfs.realTotal)}</dd></div>
				</dl>
			</div>
		</div>
		<p class="note">{t.result.paperNote}</p>

		<figure class="chart">
			<figcaption>
				<h3>{t.result.chartTitle}</h3>
				<p>{t.result.chartCaption}</p>
			</figcaption>
			<svg
				viewBox="0 0 {W} {H}"
				role="img"
				aria-label={t.result.chartTitle}
				onpointerdown={pick}
				onpointermove={pick}
			>
				{#if r.breakEvenMonth}
					<rect class="win" x={pad.l} y={pad.t} width={chart.winX - pad.l} height={H - pad.t - pad.b} />
				{/if}
				{#each chart.ticks as v}
					<line class="grid" x1={pad.l} x2={W - pad.r} y1={chart.y(v)} y2={chart.y(v)} />
					<text class="axis" x={pad.l - 8} y={chart.y(v) + 4} text-anchor="end">{compact.format(v)}</text>
				{/each}
				{#each chart.months as m}
					<text class="axis" x={chart.x(m)} y={H - 10} text-anchor="middle">{m}</text>
				{/each}
				<line class="loan-line" x1={pad.l} x2={W - pad.r} y1={chart.y(r.loan.realTotal)} y2={chart.y(r.loan.realTotal)} />
				<text class="series loan-label" x={W - pad.r} y={chart.y(r.loan.realTotal) - 8} text-anchor="end">{t.result.chartLoan}</text>
				<path class="tfs-line" d={chart.line} />
				<line class="sel" x1={chart.x(chart.sel.month)} x2={chart.x(chart.sel.month)} y1={pad.t} y2={H - pad.b} />
				<circle class="dot" cx={chart.x(chart.sel.month)} cy={chart.y(chart.sel.tfs)} r="5" />
				<g transform="translate({clamp(chart.x(chart.sel.month), pad.l + 40, W - pad.r - 40)},{pad.t + 2})">
					<rect class="stamp-box" x="-40" y="-2" width="80" height="22" rx="4" />
					<text class="stamp-text" x="0" y="13" text-anchor="middle">{chart.sel.month}. {t.form.monthShort}</text>
				</g>
			</svg>
			<div class="legend">
				<span><span class="key loan"></span>{t.result.chartLoan}</span>
				<span><span class="key tfs"></span>{t.result.chartTfs}</span>
			</div>
		</figure>
	</div>
</div>

<style>
	.calc {
		display: grid;
		gap: 24px;
		align-items: start;
	}

	@media (min-width: 960px) {
		.calc {
			grid-template-columns: 360px 1fr;
			gap: 32px;
		}
		.inputs {
			position: sticky;
			top: 24px;
		}
	}

	.inputs {
		background: var(--surface);
		border: 1px solid var(--line);
		border-radius: 16px;
		padding: 8px 20px;
	}

	fieldset {
		border: 0;
		margin: 0;
		padding: 16px 0 20px;
		min-width: 0;
		display: grid;
		gap: 12px;
	}

	fieldset + fieldset {
		border-top: 1px solid var(--line);
	}

	legend {
		padding: 0;
		margin-bottom: 4px;
		font-size: 15px;
		font-weight: 500;
		display: flex;
		align-items: center;
		gap: 8px;
		float: left;
		width: 100%;
	}

	legend + * {
		clear: both;
	}

	.pair {
		display: grid;
		grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
		gap: 12px;
	}

	.field {
		display: grid;
		gap: 4px;
		font-size: 13px;
		color: var(--ink-2);
	}

	.row {
		display: flex;
		justify-content: space-between;
		align-items: center;
	}

	.control {
		display: flex;
		align-items: center;
		height: 40px;
		background: var(--raised);
		border: 1px solid var(--line-strong);
		border-radius: 8px;
		transition: border-color 150ms var(--ease);
	}

	.control:focus-within {
		border-color: var(--accent);
	}

	.control input {
		flex: 1;
		width: 100%;
		min-width: 0;
		height: 100%;
		border: 0;
		background: transparent;
		color: var(--ink);
		font: 15px var(--mono);
		font-variant-numeric: tabular-nums;
		padding: 0 0 0 12px;
		outline: none;
		-moz-appearance: textfield;
		appearance: textfield;
	}

	.control input::-webkit-inner-spin-button,
	.control input::-webkit-outer-spin-button {
		-webkit-appearance: none;
		margin: 0;
	}

	.control i {
		font-style: normal;
		font-family: var(--mono);
		font-size: 13px;
		color: var(--ink-3);
		padding: 0 12px 0 8px;
	}

	.hint {
		font-size: 12px;
		line-height: 1.5;
		color: var(--ink-3);
		margin-top: -4px;
	}

	.range {
		width: 100%;
		accent-color: var(--accent);
		height: 28px;
		margin: 0;
	}

	.stamp {
		font-size: 12px;
		color: var(--accent-ink);
		border: 1px solid currentColor;
		box-shadow: inset 0 0 0 2px var(--surface), inset 0 0 0 3px currentColor;
		border-radius: 4px;
		padding: 2px 8px;
	}

	.key {
		display: inline-block;
		width: 10px;
		height: 10px;
		border-radius: 2px;
		flex: none;
	}

	.key.loan {
		background: var(--ink-2);
	}

	.key.tfs {
		background: var(--accent);
	}

	.results {
		display: grid;
		gap: 16px;
		min-width: 0;
	}

	.verdict {
		background: var(--raised);
		border: 1px solid var(--line);
		border-radius: 16px;
		box-shadow: var(--shadow);
		padding: 24px;
	}

	.eyebrow {
		font-size: 13px;
		color: var(--ink-3);
	}

	.winner {
		margin-top: 12px;
		font-size: 22px;
		font-weight: 500;
		line-height: 1.3;
	}

	.amount {
		margin-top: 4px;
		font-size: clamp(36px, 6vw, 52px);
		line-height: 1.1;
		font-weight: 500;
		color: var(--ink);
	}

	.verdict.tfs .amount {
		color: var(--accent-ink);
	}

	.by {
		font-size: 13px;
		color: var(--ink-3);
	}

	.breakeven {
		margin-top: 16px;
		padding-top: 16px;
		border-top: 1px solid var(--line);
		font-size: 15px;
		color: var(--ink-2);
	}

	.ledger {
		display: grid;
		gap: 16px;
	}

	@media (min-width: 640px) {
		.ledger {
			grid-template-columns: 1fr 1fr;
		}
	}

	.col {
		background: var(--surface);
		border: 1px solid var(--line);
		border-radius: 16px;
		padding: 20px;
	}

	.col h3 {
		font-size: 15px;
		font-weight: 500;
		display: flex;
		align-items: center;
		gap: 8px;
		margin-bottom: 8px;
	}

	dl {
		margin: 0;
	}

	dl div {
		display: flex;
		justify-content: space-between;
		align-items: baseline;
		gap: 12px;
		padding: 8px 0;
		border-bottom: 1px dashed var(--line-strong);
		font-size: 14px;
	}

	dt {
		color: var(--ink-2);
	}

	dt small {
		display: block;
		font-size: 12px;
		color: var(--ink-3);
	}

	dd {
		margin: 0;
		white-space: nowrap;
	}

	dl .paper dd {
		color: var(--ink-3);
	}

	dl .total {
		border-bottom: 0;
		border-top: 1px solid var(--ink);
		margin-top: 4px;
		padding-top: 12px;
		font-weight: 500;
	}

	dl .total dt {
		color: var(--ink);
	}

	.note {
		font-size: 13px;
		color: var(--ink-3);
		max-width: 64ch;
	}

	.chart {
		margin: 8px 0 0;
		background: var(--raised);
		border: 1px solid var(--line);
		border-radius: 16px;
		padding: 20px;
	}

	figcaption h3 {
		font-size: 17px;
		font-weight: 500;
	}

	figcaption p {
		font-size: 13px;
		color: var(--ink-3);
		margin-top: 4px;
		max-width: 64ch;
	}

	svg {
		display: block;
		width: 100%;
		height: auto;
		margin-top: 16px;
		touch-action: pan-y;
		cursor: ew-resize;
		user-select: none;
	}

	.grid {
		stroke: var(--line);
	}

	.axis {
		font: 11px var(--mono);
		fill: var(--ink-3);
	}

	.win {
		fill: var(--good-soft);
	}

	.loan-line {
		stroke: var(--ink-2);
		stroke-width: 1.5;
		stroke-dasharray: 6 4;
	}

	.series {
		font: 12px var(--sans);
		fill: var(--ink-2);
	}

	.tfs-line {
		fill: none;
		stroke: var(--accent);
		stroke-width: 2.5;
		stroke-linejoin: round;
		stroke-linecap: round;
	}

	.sel {
		stroke: var(--accent);
		stroke-width: 1;
		opacity: 0.4;
	}

	.dot {
		fill: var(--raised);
		stroke: var(--accent);
		stroke-width: 2.5;
	}

	.stamp-box {
		fill: var(--raised);
		stroke: var(--accent);
	}

	.stamp-text {
		font: 500 12px var(--mono);
		fill: var(--accent-ink);
	}

	.legend {
		display: flex;
		gap: 16px;
		margin-top: 8px;
		font-size: 13px;
		color: var(--ink-2);
	}

	.legend > span {
		display: inline-flex;
		align-items: center;
		gap: 8px;
	}
</style>
