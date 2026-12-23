export type Lang = 'tr' | 'en';

export const SITE = 'https://tasarruf.cihat.dev';

export const path = (lang: Lang) => (lang === 'tr' ? '/' : '/en/');

const tr = {
	locale: 'tr-TR',
	ogLocale: 'tr_TR',
	title: 'Kredi mi, Tasarruf Finansman mı? Enflasyonlu Hesaplama',
	description:
		'Banka kredisi ile tasarruf finansman (evim sistemi) maliyetini bugünün parasıyla karşılaştırın: taksitlerin enflasyonla erimesi, teslimata kadar artan fiyat ve bekleme süresindeki kira dahil. Ücretsiz, kayıt yok.',
	brand: 'Kredi mi TFS mi',
	switchLabel: 'English',
	nav: { calc: 'Hesapla', how: 'Nasıl hesaplıyoruz', faq: 'Sorular', apps: 'Uygulamalar' },
	heroKicker: 'Tasarruf finansman hesaplama',
	h1: 'Kredi mi, tasarruf finansman mı? Bugünün parasıyla karşılaştırın',
	lead: 'Kredide ev ya da araba bugün sizindir, taksitleri enflasyon eritir. Tasarruf finansmanda faiz yoktur ama para teslimat ayında gelir ve o güne kadar fiyat artar. Araç iki yolu da aynı terazide, bugünkü liraya çevirip tartar.',
	heroCta: 'Hesaplamaya başla',
	heroSecondary: 'Yöntemi oku',
	form: {
		general: 'Hedef ve enflasyon',
		price: 'Ev ya da araç fiyatı (bugün)',
		inflation: 'Aylık enflasyon',
		inflationHint: 'TÜİK’in son açıkladığı aylık TÜFE’yi yazın',
		priceGrowth: 'Aylık fiyat artışı',
		priceGrowthHint: 'Konut ya da araç fiyatının aylık artışı, bilmiyorsanız enflasyonla aynı bırakın',
		loan: 'Banka kredisi',
		loanRate: 'Aylık faiz',
		loanTerm: 'Vade',
		tfs: 'Tasarruf finansman',
		tfsTerm: 'Vade',
		tfsFee: 'Organizasyon ücreti',
		delivery: 'Teslimat ayı',
		deliveryHint: 'İlk 150 gün teslimat yapılmaz, en erken 5. ay',
		rent: 'Teslimata kadar aylık kira',
		rentHint: 'Beklerken ödediğiniz kira ya da taşıma masrafı, bugünkü tutar',
		month: 'ay',
		monthShort: 'ay',
		feeShare: (v: string) => `Fiyata oranı %${v}`
	},
	result: {
		title: 'Bugünün parasıyla sonuç',
		cheaper: { loan: 'Banka kredisi daha ucuz', tfs: 'Tasarruf finansman daha ucuz' },
		by: 'fark, bugünkü lirayla',
		atMonth: (m: number) => `${m}. ayda teslimatla`,
		breakEven: (m: number) => `Teslimat ${m}. aya kadar gelirse tasarruf finansman öne geçer.`,
		breakEvenNone: 'Bu ayarlarla hiçbir teslimat ayında tasarruf finansman öne geçmiyor.',
		breakEvenAll: 'Bu ayarlarla her teslimat ayında tasarruf finansman öne geçiyor.',
		loanCol: 'Banka kredisi',
		tfsCol: 'Tasarruf finansman',
		installment: 'Aylık taksit',
		paper: 'Kağıt üstünde toplam',
		real: 'Bugünkü değerle toplam',
		interest: 'Toplam faiz',
		fee: 'Organizasyon ücreti',
		realInstallments: 'Taksitler (bugünkü değer)',
		gap: 'Teslimatta fiyat farkı',
		gapNote: (v: string) => `Teslimatta fiyat ${v} olur`,
		rentLine: 'Bekleme kirası (bugünkü değer)',
		paperNote:
			'Kağıt üstündeki toplamlar enflasyonu yok sayar. Kredi faizi bunlarda büyük görünür, ama gelecekte ödenen her taksit bugün daha az değerlidir.',
		chartTitle: 'Teslimat ayına göre gerçek maliyet',
		chartCaption:
			'Çizgi, tasarruf finansmanın bugünkü değerle toplam maliyetini her teslimat ayı için gösterir. Yatay çizgi kredinin maliyetidir.',
		chartLoan: 'Kredi',
		chartTfs: 'TFS',
		chartYou: 'Seçili ay'
	},
	why: {
		title: 'Enflasyon sonucu neden değiştirir',
		items: [
			{
				h: 'Kredi taksitleri erir',
				p: 'Kredi taksiti her ay aynıdır. Fiyatlar ayda yüzde 2 artıyorsa 36. aydaki taksit, bugünün parasıyla aşağı yukarı yarı değerindedir. Kredinin kağıt üstündeki faizi bu yüzden gerçek maliyetinden büyük görünür.'
			},
			{
				h: 'Teslimata kadar fiyat artar',
				p: 'Tasarruf finansmanda sözleşmedeki tutar sabittir, eve ya da arabaya ise teslimat ayının fiyatı ödenir. Aradaki farkı cebinizden tamamlarsınız. Teslimat geciktikçe bu fark büyür.'
			},
			{
				h: 'Beklerken kira ödersiniz',
				p: 'Krediyle ev bugün alınır, kira biter. Tasarruf finansmanda teslimata kadar kira sürer. Araç bu kirayı enflasyonla artırır ve bugünkü değere çevirip maliyete ekler.'
			}
		]
	},
	how: {
		title: 'Nasıl hesaplıyoruz',
		intro:
			'Her ödeme, yapıldığı ayın enflasyonuyla bugüne indirilir. Böylece 5 yıl sonra ödenen 10.000 TL ile bugün ödenen 10.000 TL aynı sayılmaz. Toplamlar bu bugünkü değerlerin toplamıdır.',
		rows: [
			['Kredi taksiti', 'P × r ÷ (1 − (1 + r)^−n)'],
			['Bugünkü değer', 'ödeme ÷ (1 + e)^ay'],
			['Teslimatta fiyat', 'P × (1 + f)^teslimat'],
			['TFS gerçek maliyet', 'ücret + taksitler + fiyat farkı + kira']
		],
		legend: 'P: bugünkü fiyat, r: aylık faiz, n: vade, e: aylık enflasyon, f: aylık fiyat artışı',
		limits:
			'Sigorta, ekspertiz, dosya masrafı, vergiler, kampanyalar ve peşinat şartları dahil değildir. Organizasyon ücreti sözleşmenin başında ödenmiş kabul edilir. Sonuç bir karşılaştırmadır, teklif değildir. Karar vermeden önce banka ve şirketin verdiği ödeme planını esas alın.'
	},
	faq: {
		title: 'Sık sorulan sorular',
		items: [
			{
				q: 'Tasarruf finansman sistemi nedir?',
				a: 'Faizsiz bir birikim modelidir. Her ay taksit ödersiniz, şirket sözleşmedeki ayda ev ya da araç için tutarı size verir. Faiz yerine bir kez organizasyon ücreti ödenir. Halk arasında evim sistemi de denir.'
			},
			{
				q: 'Faizsiz olduğu halde tasarruf finansman neden pahalı çıkabilir?',
				a: 'Para teslimat ayında gelir ve o güne kadar fiyat artar. Sözleşme tutarı sabit kaldığı için farkı siz ödersiniz. Kira da sürer. Teslimat geç gelirse bu iki kalem faizden daha ağır basabilir.'
			},
			{
				q: 'Kredi faizi yüksekken kredi neden ucuz çıkabilir?',
				a: 'Kredi taksiti sabittir ama paranın değeri her ay düşer. Enflasyon faize yakınsa ileriki taksitler bugünün parasıyla çok daha hafiftir. Araç bunu bugünkü değerle gösterir.'
			},
			{
				q: 'Hangi enflasyon oranını yazmalıyım?',
				a: 'TÜİK’in açıkladığı son aylık TÜFE iyi bir başlangıçtır. Yıllık oranı aya çevirmek için (1 + yıllık)^(1/12) − 1 kullanılır. Farklı oranlar deneyip sonucun ne kadar değiştiğine bakın.'
			},
			{
				q: 'En erken hangi ay teslimat alınabilir?',
				a: 'Sözleşmeden sonraki ilk 150 gün içinde teslimat yapılmaz, bu yüzden araç en erken 5. ayı kabul eder. Gerçek teslimat ayı şirketin planına ve ödediğiniz tutara bağlıdır.'
			},
			{
				q: 'Girdiğim bilgiler bir yere gönderiliyor mu?',
				a: 'Hayır. Hesaplama tamamen tarayıcınızda yapılır, kayıt ya da hesap gerekmez.'
			}
		]
	},
	apps: {
		title: 'Bütçenize yardım eden uygulamalarımız',
		intro: 'Aynı ekipten, iPhone ve iPad için.',
		list: [
			{
				id: 'paidly',
				name: 'Paidly',
				tag: 'Fatura ve teklif hazırlama',
				p: 'Serbest çalışıyorsanız taksit günü gelmeden alacağınızı toplayın: dakikalar içinde fatura ve fiyat teklifi hazırlayıp PDF gönderin.'
			},
			{
				id: 'rotabook',
				name: 'Rotabook',
				tag: 'Vardiya ve maaş takvimi',
				p: 'Vardiyalı çalışıyorsanız ay sonu kazancınızı önceden görün, taksiti kazancınıza göre planlayın.'
			}
		],
		cta: 'App Store’da aç',
		all: 'Tüm uygulamalar'
	},
	footer: {
		by: 'Cihat Salık yaptı',
		note: 'Yatırım tavsiyesi değildir.',
		source: 'Kaynak kodu'
	}
};

export type Dict = typeof tr;

const en: Dict = {
	locale: 'en-US',
	ogLocale: 'en_US',
	title: 'Bank Loan vs Tasarruf Finansman: Inflation-Adjusted Calculator',
	description:
		'Compare a Turkish bank loan with a tasarruf finansman (interest-free savings finance) plan in today’s money: loan installments eroded by inflation, price rises until delivery and rent while you wait. Free, no sign-up.',
	brand: 'Loan or TFS',
	switchLabel: 'Türkçe',
	nav: { calc: 'Calculate', how: 'Method', faq: 'Questions', apps: 'Apps' },
	heroKicker: 'Tasarruf finansman calculator',
	h1: 'Bank loan or tasarruf finansman? Compare them in today’s money',
	lead: 'With a loan the home or car is yours today and inflation shrinks every installment. Tasarruf finansman charges no interest, but the money arrives on the delivery month and prices keep rising until then. This tool turns both into today’s lira and weighs them on the same scale.',
	heroCta: 'Start calculating',
	heroSecondary: 'Read the method',
	form: {
		general: 'Target and inflation',
		price: 'Home or car price (today)',
		inflation: 'Monthly inflation',
		inflationHint: 'Use the latest monthly CPI published by TÜİK',
		priceGrowth: 'Monthly price growth',
		priceGrowthHint: 'How fast home or car prices rise each month; keep it equal to inflation if unsure',
		loan: 'Bank loan',
		loanRate: 'Monthly interest',
		loanTerm: 'Term',
		tfs: 'Tasarruf finansman',
		tfsTerm: 'Term',
		tfsFee: 'Organization fee',
		delivery: 'Delivery month',
		deliveryHint: 'No delivery in the first 150 days, so month 5 at the earliest',
		rent: 'Monthly rent until delivery',
		rentHint: 'Rent or transport you pay while waiting, in today’s amount',
		month: 'months',
		monthShort: 'mo',
		feeShare: (v: string) => `${v}% of the price`
	},
	result: {
		title: 'Result in today’s money',
		cheaper: { loan: 'The bank loan costs less', tfs: 'Tasarruf finansman costs less' },
		by: 'difference in today’s lira',
		atMonth: (m: number) => `with delivery in month ${m}`,
		breakEven: (m: number) => `Tasarruf finansman wins if delivery comes by month ${m}.`,
		breakEvenNone: 'With these inputs tasarruf finansman never wins, whatever the delivery month.',
		breakEvenAll: 'With these inputs tasarruf finansman wins for every delivery month.',
		loanCol: 'Bank loan',
		tfsCol: 'Tasarruf finansman',
		installment: 'Monthly installment',
		paper: 'Total on paper',
		real: 'Total in today’s money',
		interest: 'Total interest',
		fee: 'Organization fee',
		realInstallments: 'Installments (today’s value)',
		gap: 'Price gap at delivery',
		gapNote: (v: string) => `Price at delivery: ${v}`,
		rentLine: 'Rent while waiting (today’s value)',
		paperNote:
			'Totals on paper ignore inflation. They make loan interest look large, yet every future installment is worth less than the same amount today.',
		chartTitle: 'Real cost by delivery month',
		chartCaption:
			'The line shows the total cost of tasarruf finansman in today’s money for each delivery month. The flat line is the loan.',
		chartLoan: 'Loan',
		chartTfs: 'TFS',
		chartYou: 'Selected'
	},
	why: {
		title: 'Why inflation changes the answer',
		items: [
			{
				h: 'Loan installments shrink',
				p: 'A loan installment stays the same every month. If prices rise 2% a month, the installment in month 36 is worth roughly half as much in today’s money. That is why the interest on paper overstates the real cost.'
			},
			{
				h: 'Prices rise until delivery',
				p: 'The amount in a tasarruf finansman contract is fixed, while the home or car costs whatever it costs on the delivery month. You pay the gap yourself, and it grows the later delivery comes.'
			},
			{
				h: 'You pay rent while you wait',
				p: 'A loan buys the home today and the rent stops. With tasarruf finansman the rent goes on until delivery. The tool grows that rent with inflation and adds its value in today’s money.'
			}
		]
	},
	how: {
		title: 'How we calculate',
		intro:
			'Each payment is discounted to today with inflation for the month it is paid, so 10,000 TL paid in five years does not count the same as 10,000 TL paid today. Totals are sums of these present values.',
		rows: [
			['Loan installment', 'P × r ÷ (1 − (1 + r)^−n)'],
			['Present value', 'payment ÷ (1 + i)^month'],
			['Price at delivery', 'P × (1 + g)^delivery'],
			['TFS real cost', 'fee + installments + price gap + rent']
		],
		legend: 'P: price today, r: monthly interest, n: term, i: monthly inflation, g: monthly price growth',
		limits:
			'Insurance, appraisal, file fees, taxes, campaigns and down-payment rules are not included. The organization fee is treated as paid at signing. The result is a comparison, not an offer. Base your decision on the payment plans the bank and the company give you.'
	},
	faq: {
		title: 'Frequently asked questions',
		items: [
			{
				q: 'What is tasarruf finansman?',
				a: 'An interest-free savings model regulated in Turkey. You pay monthly installments and the company pays out the amount for a home or car on the delivery month in your contract. Instead of interest you pay a one-time organization fee. It is often called the evim sistemi.'
			},
			{
				q: 'Why can an interest-free plan cost more?',
				a: 'The money arrives on the delivery month and prices rise until then. The contract amount stays fixed, so you cover the gap. Rent continues too. With a late delivery these two can outweigh loan interest.'
			},
			{
				q: 'Why can a high-interest loan come out cheaper?',
				a: 'Loan installments are fixed while money loses value every month. When inflation is close to the interest rate, later installments are much lighter in today’s money. The tool shows this as present value.'
			},
			{
				q: 'Which inflation rate should I enter?',
				a: 'The latest monthly CPI from TÜİK is a good start. To turn a yearly rate into a monthly one use (1 + yearly)^(1/12) − 1. Try a few rates and see how much the result moves.'
			},
			{
				q: 'What is the earliest delivery month?',
				a: 'There is no delivery in the first 150 days after signing, so the tool starts at month 5. The real delivery month depends on the company’s plan and how much you have paid.'
			},
			{
				q: 'Is my data sent anywhere?',
				a: 'No. Everything is calculated in your browser, with no sign-up or account.'
			}
		]
	},
	apps: {
		title: 'Our apps for your budget',
		intro: 'From the same maker, for iPhone and iPad.',
		list: [
			{
				id: 'paidly',
				name: 'Paidly',
				tag: 'Invoice and quote maker',
				p: 'Freelancing? Get paid before the installment is due: make an invoice or estimate in minutes and send it as a PDF.'
			},
			{
				id: 'rotabook',
				name: 'Rotabook',
				tag: 'Shift calendar with pay',
				p: 'Working shifts? See this month’s earnings ahead of time and plan installments around them.'
			}
		],
		cta: 'Open in the App Store',
		all: 'All apps'
	},
	footer: {
		by: 'Made by Cihat Salık',
		note: 'Not investment advice.',
		source: 'Source code'
	}
};

export const dict: Record<Lang, Dict> = { tr, en };

export const appLinks: Record<string, { id: number; tr: string; en: string }> = {
	paidly: {
		id: 6749910084,
		tr: 'https://apps.apple.com/tr/app/id6749910084?pt=127899846&ct=tool_tasarruf_paidly&mt=8',
		en: 'https://apps.apple.com/app/id6749910084?pt=127899846&ct=tool_tasarruf_paidly&mt=8'
	},
	rotabook: {
		id: 6840079201,
		tr: 'https://apps.apple.com/tr/app/id6840079201?pt=127899846&ct=tool_tasarruf_rotabook&mt=8',
		en: 'https://apps.apple.com/app/id6840079201?pt=127899846&ct=tool_tasarruf_rotabook&mt=8'
	}
};
