<script lang="ts">
	import {
		GeneralParameters,
		LoanParameters,
		TfsParameters,
		LoanSummaryCard,
		TfsSummaryCard,
		ComparisonResult,
		MonthlyAnalysisChart
	} from '$lib/components/financial';
</script>

<svelte:head>
	<title>Kredi mi, Tasarruf Finansman mı? Ücretsiz Hesaplama Aracı</title>
	<meta name="description" content="Banka kredisi ile Tasarruf Finansman Sistemi (evim sistemi) arasında aylık ödeme, toplam faiz ve toplam maliyeti teslimat ayına göre karşılaştırın. Ücretsiz, kayıt yok." />
	<link rel="canonical" href="https://deferredfinance.cihat.dev/" />
	<meta property="og:type" content="website" />
	<meta property="og:locale" content="tr_TR" />
	<meta property="og:url" content="https://deferredfinance.cihat.dev/" />
	<meta property="og:title" content="Kredi mi, Tasarruf Finansman mı? Ücretsiz Hesaplama Aracı" />
	<meta property="og:description" content="Aylık ödeme, toplam faiz ve toplam maliyeti teslimat ayına göre karşılaştırın." />
	<meta property="og:image" content="https://deferredfinance.cihat.dev/og.png" />
	<meta property="og:image:width" content="1200" />
	<meta property="og:image:height" content="630" />
	<meta name="twitter:card" content="summary_large_image" />
	{@html `<script type="application/ld+json">${JSON.stringify({
		'@context': 'https://schema.org',
		'@type': 'WebApplication',
		name: 'Finansman Karşılaştırma Aracı',
		url: 'https://deferredfinance.cihat.dev/',
		inLanguage: 'tr',
		applicationCategory: 'FinanceApplication',
		operatingSystem: 'Any',
		offers: { '@type': 'Offer', price: '0', priceCurrency: 'TRY' },
		author: { '@type': 'Person', name: 'Cihat Salık', url: 'https://cihat.dev' }
	})}</script>`}
</svelte:head>

<div class="container mx-auto p-4 md:p-8 max-w-7xl">
	<div class="mb-4">
		<h1 class="text-3xl font-bold mb-2">Finansman Karşılaştırma Aracı</h1>
		<p class="text-muted-foreground">
			Banka kredisi ile Tasarruf Finansman Sistemleri(Evim Sistemleri) arasındaki farkı hesaplayın
		</p>
		<p class="text-muted-foreground text-sm mt-2 font-bold max-w-xl">
			Bu aracı kullanarak, Banka Kredisi ile Tasarruf Finansman Sistemi arasındaki farkı kabaca hesaplayabilirsiniz. 
			Degisen Enflasyon faktörleri hesaplamaya dahil edilmemektedir.
		</p>
	</div>

	<div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
		<!-- Input Form -->
		<div class="lg:col-span-1 space-y-6">
			<GeneralParameters />
			<LoanParameters />
			<TfsParameters />
		</div>

		<!-- Results Section -->
		<div class="lg:col-span-2 space-y-6">
			<!-- Summary Cards -->
			<div class="grid grid-cols-1 md:grid-cols-2 gap-4">
				<LoanSummaryCard />
				<TfsSummaryCard />
			</div>

			<!-- Comparison Result -->
			<ComparisonResult />

			<!-- Monthly Comparison Chart -->
			<MonthlyAnalysisChart />
		</div>
	</div>

	<section class="mt-10 max-w-3xl space-y-4 text-sm leading-relaxed">
		<h2 class="text-xl font-semibold">Araç ne hesaplar?</h2>
		<p>
			Aynı hedef tutar ve vade için iki yolu yan yana koyar. Banka kredisinde girilen faiz oranıyla aylık
			taksit ve toplam faiz hesaplanır. Tasarruf Finansman Sisteminde faiz yerine organizasyon ücreti ödenir
			ve konut ya da taşıt, sözleşmedeki teslimat ayında alınır; araç aylık ödemeyi ve toplam maliyeti bu
			ücrete göre çıkarır.
		</p>
		<h2 class="text-xl font-semibold">Teslimat ayı neden önemli?</h2>
		<p>
			TFS'de ödemeye ilk aydan başlanır ama teslimat daha sonra gelir. Fark analizi grafiği, teslimatın hangi
			aya düştüğüne göre iki seçeneğin toplam maliyet farkını gösterir. Teslimat geciktikçe beklenen süre boyunca
			ödenen tutar artar; bu süreyi kendi sözleşmenizdeki koşullarla karşılaştırın.
		</p>
		<h2 class="text-xl font-semibold">Neyi hesaba katmaz?</h2>
		<p>
			Sonuçlar kaba bir karşılaştırmadır. Sigorta, ekspertiz, dosya masrafı, vergi ve kurum kampanyaları dahil
			değildir. Karar vermeden önce banka ve tasarruf finansman şirketinin size verdiği ödeme planını esas alın.
		</p>
	</section>
</div>

<style>
	:global(body) {
		font-family: system-ui, -apple-system, sans-serif;
	}
</style>
