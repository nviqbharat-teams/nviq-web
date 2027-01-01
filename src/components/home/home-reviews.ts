// Real customer reviews for the home pages. The section on / and /hi shows only when this list has entries.
// Rule (src/lib/proof.ts): never add a made-up or paraphrased review. Each one needs the customer's OK to be shown.
// TODO(owner): send real reviews (quote, name, vehicle or business, city). Hindi quote is optional.
export type HomeReview = {
  quote: string;
  quoteHi?: string;
  name: string;
  /** e.g. "Tipper owner, Jaipur" */
  role: string;
};

export const HOME_REVIEWS: HomeReview[] = [];
