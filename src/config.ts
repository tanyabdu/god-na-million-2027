const supportMessage = encodeURIComponent(
  'Таня, у меня вопрос о программе «Год на миллион — 2027»',
)

export const siteConfig = {
  productName: 'Год на миллион — 2027',
  marathonName: 'Год на миллион — 2027',
  marathonOfferEnds: '6 декабря, 23:59 мск',
  salesClose: '15 декабря',
  salesOpen: false,
  programStarts: '15 декабря 2026',
  programEnds: '21 декабря 2026',
  specialPricePlaces: 20,
  // Платёжные ссылки предоставлены Таней 09.12.2026. Выдача писем проверяется отдельно.
  tariffs: {
    self: {
      marathonPrice: 5990,
      regularPrice: 5990,
      paymentUrl: 'https://payform.ru/lqdd0hx/',
    },
    support: {
      marathonPrice: 7990,
      regularPrice: 7990,
      paymentUrl: 'https://payform.ru/mddd0hR/',
      places: null as number | null,
    },
  },
  supportUrl: `https://t.me/tati012?text=${supportMessage}`,
  offerUrl: './offer.html',
  privacyUrl: 'https://tanyamatrix.taplink.ws/a/agreement/2/',
  consentUrl: 'https://tanyamatrix.taplink.ws/a/agreement/3/',
}
