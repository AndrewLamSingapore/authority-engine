/** Public navigation only. This registry does not assert private runtime health. */
export const projects = [
  {
    id: 'portal', name: 'The Portal', category: 'Turn ideas into questions. Turn questions into experiments.',
    description: 'Turn an idea into a guided discovery, develop a question in a collective discussion room, and inspect hypothesis histories, hybrid retrieval and living-engine runs in the open Observatory.',
    status: 'Working research prototype', boundary: 'Generated hypotheses and internal benchmarks do not establish scientific discovery or independently validated collaboration.',
    path: '/portal', href: 'https://the-portal-ten.vercel.app/', external: true, linkLabel: 'Open The Portal',
  },
  {
    id: 'orqevia', name: 'ORQEVIA', category: 'Intelligence that acts. Results you can verify.',
    description: 'Coordinate authorized work across AI models and tools, record decisions and produce verifiable execution receipts. Explore the public prototypes and evidence.',
    status: 'Source and public prototypes', boundary: 'The public walkthrough does not execute private AI tasks. Commercial Results as a Service and independent cloud acceptance are not established.',
    path: '/orqevia', href: '/orqevia', external: false, linkLabel: 'Explore the walkthrough',
  },
  {
    id: 'velyqua', name: 'VELYQUA', category: 'Flagship project · Intelligence for living water',
    description: 'Explore the cinematic product site and working aquarium app: manual water tests, observations, care history and private account sync. The research direction connects aquatic observations, environmental change and care outcomes.',
    status: 'Working software prototype', boundary: 'AI-assisted monitoring, physical sensor performance, early-warning outcomes and commercial demand remain development and validation goals.',
    path: '/velyqua', href: 'https://velyqua.vercel.app/', external: true, linkLabel: 'Open VELYQUA',
  },
  {
    id: 'living-worlds', name: 'Living Worlds', category: 'Your choices shape the world.',
    description: 'Explore a live narrative guest preview, an original read-only tabletop board, and a separate playable browser-only practice adventure.',
    status: 'Live narrative and tabletop practice', boundary: 'Narrative guest continuity is browser-bound. Tabletop practice runs locally without saves; server-authoritative saved tabletop sessions are not yet public.',
    path: '/living-worlds', href: 'https://living-worlds-andrew-lam-singapore.vercel.app/', external: true, linkLabel: 'Explore Living Worlds',
  },
  {
    id: 'sky-tablet', name: 'Sky Tablet — Project Genesis', category: 'Explore civilisation. Test ideas against evidence.',
    description: 'Explore cinematic Mesopotamia and the development of Project Genesis: research, immersive learning and mission-aligned collections.',
    status: 'Working prototype', boundary: 'Historical scenes are artistic interpretations; Genesis source is merged; research and educational collections remain in development, not a trading store or verified scientific discovery.',
    path: '/sky-tablet', href: 'https://sky-tablet.vercel.app/', external: true, linkLabel: 'Explore The Sky Tablet',
  },
];
