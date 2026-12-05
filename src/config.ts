const supportMessage = encodeURIComponent(
  'Таня, у меня вопрос о программе «Год на миллион — 2027»',
)

export const siteConfig = {
  productName: 'Год на миллион — 2027',
  marathonName: 'Год на миллион — 2027',
  marathonOfferEnds: '6 декабря, 23:59 мск',
  salesClose: '13 декабря, 23:59 мск',
  programStarts: '15 декабря 2026',
  programEnds: '21 декабря 2026',
  specialPricePlaces: 20,
  // Платёжные ссылки предоставлены Таней 05.12.2026. Выдача писем проверяется отдельно.
  tariffs: {
    self: {
      marathonPrice: 4990,
      regularPrice: 5990,
      paymentUrl: 'https://payform.ru/lrdboUg/',
    },
    support: {
      marathonPrice: 6990,
      regularPrice: 7990,
      paymentUrl: 'https://payform.ru/oedboVE/',
      places: null as number | null,
    },
  },
  supportUrl: `https://t.me/tati012?text=${supportMessage}`,
  offerUrl: './offer.html',
  privacyUrl: 'https://tanyamatrix.taplink.ws/a/agreement/2/',
  consentUrl: 'https://tanyamatrix.taplink.ws/a/agreement/3/',
}
