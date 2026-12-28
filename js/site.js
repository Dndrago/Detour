// The game's name and the details shown to players, in one place.
// Change `name` here and rebuild: pages, share text, the shop and Stripe all follow.
// Everything in this file is public. Secret keys never go here.
export const SITE = Object.freeze({
  name: 'Swerved',
  /** The single letter on the licence plate's band. */
  mark: 'S',
  /** The one-off paid version. */
  paidName: 'Full Tank',
  /** Price in pence, VAT included, and how it is shown. */
  priceMinor: 499,
  currency: 'gbp',
  priceLabel: '£4.99',

  // UK law asks a seller to show who they are. Live payments stay switched off until all three are filled in.
  sellerName: '',
  sellerAddress: '',
  contactEmail: '',

  /** Shown at the top of the privacy and terms pages. */
  policyDate: '28 December 2026',
});
