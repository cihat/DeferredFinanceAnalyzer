export const MIN_DELIVERY_MONTH = 5;

export interface Inputs {
	price: number;
	loanRate: number;
	loanTerm: number;
	tfsTerm: number;
	tfsFee: number;
	deliveryMonth: number;
	inflation: number;
	priceGrowth: number;
	rent: number;
}

export interface LoanResult {
	installment: number;
	nominalTotal: number;
	interest: number;
	realTotal: number;
}

export interface TfsResult {
	installment: number;
	nominalTotal: number;
	realInstallments: number;
	priceAtDelivery: number;
	priceGap: number;
	realPriceGap: number;
	realRent: number;
	realTotal: number;
}

export interface Comparison {
	loan: LoanResult;
	tfs: TfsResult;
	winner: 'loan' | 'tfs';
	realDifference: number;
	nominalDifference: number;
	breakEvenMonth: number | null;
	curve: { month: number; tfs: number }[];
}

const pct = (v: number) => v / 100;

// Present value of `count` equal payments made at the end of months 1..count.
function annuityPV(payment: number, monthlyRate: number, count: number) {
	if (count <= 0) return 0;
	if (monthlyRate === 0) return payment * count;
	return (payment * (1 - Math.pow(1 + monthlyRate, -count))) / monthlyRate;
}

export function loan(p: Inputs): LoanResult {
	const r = pct(p.loanRate);
	const n = p.loanTerm;
	const installment = r === 0 ? p.price / n : (p.price * r) / (1 - Math.pow(1 + r, -n));
	const nominalTotal = installment * n;
	return {
		installment,
		nominalTotal,
		interest: nominalTotal - p.price,
		realTotal: annuityPV(installment, pct(p.inflation), n)
	};
}

export function tfs(p: Inputs, deliveryMonth = p.deliveryMonth): TfsResult {
	const i = pct(p.inflation);
	const installment = p.price / p.tfsTerm;
	const priceAtDelivery = p.price * Math.pow(1 + pct(p.priceGrowth), deliveryMonth);
	const priceGap = priceAtDelivery - p.price;
	const discount = Math.pow(1 + i, deliveryMonth);
	const realInstallments = annuityPV(installment, i, p.tfsTerm);
	const realPriceGap = priceGap / discount;
	// Rent rises with inflation, so in today's money every month costs the same `rent / (1 + i)`.
	const realRent = (p.rent * deliveryMonth) / (1 + i);
	return {
		installment,
		nominalTotal: p.price + p.tfsFee,
		realInstallments,
		priceAtDelivery,
		priceGap,
		realPriceGap,
		realRent,
		realTotal: p.tfsFee + realInstallments + realPriceGap + realRent
	};
}

export function compare(p: Inputs): Comparison {
	const l = loan(p);
	const t = tfs(p);
	const curve: Comparison['curve'] = [];
	let breakEvenMonth: number | null = null;
	for (let m = MIN_DELIVERY_MONTH; m <= p.tfsTerm; m++) {
		const real = tfs(p, m).realTotal;
		curve.push({ month: m, tfs: real });
		if (real < l.realTotal) breakEvenMonth = m;
	}
	return {
		loan: l,
		tfs: t,
		winner: t.realTotal < l.realTotal ? 'tfs' : 'loan',
		realDifference: Math.abs(l.realTotal - t.realTotal),
		nominalDifference: l.nominalTotal - t.nominalTotal,
		breakEvenMonth,
		curve
	};
}
