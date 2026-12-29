// The game's name and the details shown to players, in one place.
// Change `name` here and rebuild: pages, share text, the shop and Stripe all follow.
// Everything in this file is public. Secret keys never go here.
export const SITE = Object.freeze({
  name: 'Swerved',
  /** The single letter on the licence plate's band. */
  mark: 'S',
  /** The logo, for the top bar, the home page and the opening. It spells the name, so it changes with it. */
  logo: './img/logo.svg',
  /** Its width and height, so the page doesn't jump while it loads. */
  logoWidth: 1077,
  logoHeight: 234,
  /** The first day of the site, as YYYY-MM-DD. Daily game #1, weekly sets and new modes all count from it. */
  launchDate: '2026-12-29',

  /** What someone becomes by paying once. */
  paidName: 'Supporter',
  /** The page about it, and its link in the top bar. */
  paidPage: 'Premium',
  /** Price in pence, VAT included, and how it is shown. */
  priceMinor: 499,
  currency: 'gbp',
  priceLabel: '£4.99',

  /**
   * Games a day in all the game modes together, for players without Premium. The daily game never counts.
   * It only applies while Premium is really on sale (see modeLimit in server/shop.js). 0 means no limit.
   */
  freeModeGames: 5,

  // UK law asks a seller to show who they are. Live payments stay switched off until all three are filled in.
  sellerName: '',
  sellerAddress: '',
  contactEmail: '',

  /** Shown at the top of the privacy and terms pages. */
  policyDate: '28 December 2026',
});
