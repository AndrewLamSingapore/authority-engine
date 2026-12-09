// Deterministic planning only. No network, publication, or proof verification.
const products = Object.freeze({
  'authority-engine': ['Operations and applied AI stakeholders', 'Discuss a role or collaboration'],
  orqevia: ['Governed AI workflow evaluators', 'Discuss a scoped synthetic workflow'],
  'the-portal': ['Discovery learners and collaborators', 'Try local discovery or provide feedback'],
  velyqua: ['Aquatic operators', 'Discuss a problem or pilot hypothesis'],
  'velyqua-website': ['Prospective aquatic technology users', 'Discuss a product enquiry'],
  'living-worlds': ['Tabletop and narrative players', 'Try practice or provide feedback'],
  'sky-tablet': ['Research and education audiences', 'Explore source-linked learning'],
  'maxwell-operations-toolkit': ['Singapore container operations prospects', 'Scope a service enquiry'],
});
const channels = new Set(['website', 'github', 'linkedin', 'email', 'video']);
const sha = /^[a-f0-9]{40}$/;
const fields = new Set(['product', 'revision', 'channel', 'locale', 'ciRevision', 'deploymentRevision']);

export function planMarketingBrief(input) {
  if (!input || typeof input !== 'object' || Array.isArray(input) ||
      Object.keys(input).some(key => !fields.has(key))) {
    throw new TypeError('Invalid marketing planning fields');
  }
  const { product, revision, channel, locale, ciRevision, deploymentRevision } = input;
  if (typeof product !== 'string' || !Object.hasOwn(products, product) ||
      typeof revision !== 'string' || !sha.test(revision) ||
      !channels.has(channel) || !['en', 'zh-CN'].includes(locale)) {
    throw new TypeError('Invalid product, revision, channel or locale');
  }
  for (const reference of [ciRevision, deploymentRevision]) {
    if (reference !== undefined && reference !== revision) {
      throw new TypeError('Evidence revision must match source revision');
    }
  }
  const [audienceHypothesis, nextAction] = products[product];
  return {
    id: ['pmi-v1', product, revision, channel, locale].join(':'),
    product, revision, channel, locale,
    audienceHypothesis, nextAction,
    sourceUrl: 'https://github.com/AndrewLamSingapore/' + product + '/tree/' + revision,
    evidenceReferences: {
      source: 'supplied_unverified',
      ci: ciRevision === undefined ? 'missing' : 'supplied_unverified',
      deployment: deploymentRevision === undefined ? 'missing' : 'supplied_unverified',
      independentOutcome: 'unknown',
    },
    status: 'planning_only',
    requiredReviews: ['source_identity', 'claim_evidence', 'privacy', 'editorial', 'locale', 'channel_authorization'],
    publicationAuthorized: false,
    outreachAuthorized: false,
  };
}
