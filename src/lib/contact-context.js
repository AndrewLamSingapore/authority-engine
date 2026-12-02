export const careerInquiryType = 'Operations Intelligence or AI Opportunity';
export const inquiryTypes = [careerInquiryType,'Operations Excellence Opportunity','Supply Chain or Analytics Collaboration','ORQEVIA / Governed AI Conversation','VELYQUA / Water Intelligence','The Portal / Discovery Collaboration','Living Worlds / Creative Collaboration','Sky Tablet / Commerce Collaboration','Sky Tablet / Research Conversation','Professional Inquiry','Maxwell Container Service'];
const sources = {
  'authority-engine': ['Authority Engine',careerInquiryType,''],
  github: ['GitHub','Professional Inquiry',''],
  portal: ['The Portal','The Portal / Discovery Collaboration','I’d like to explore a connection or collaboration around The Portal.'],
  velyqua: ['VELYQUA','VELYQUA / Water Intelligence','I’d like to discuss an aquarium or aquaculture monitoring problem and a potential VELYQUA pilot. The current problem is: '],
  'living-worlds': ['Living Worlds','Living Worlds / Creative Collaboration','I’d like to discuss Living Worlds, world-building or a creative collaboration.'],
  'sky-tablet': ['Sky Tablet','Sky Tablet / Commerce Collaboration','I’d like to discuss Sky Tablet’s curated commerce direction, design or digital retail collaboration.'],
  'maxwell-excel': ['Maxwell Excel','Maxwell Container Service','I’d like to discuss a container-handling requirement.'],
  'maxwell-toolkit': ['Maxwell Excel','Maxwell Container Service','I’d like to discuss an actual container service requirement. The toolkit is a learning demonstration.'],
  'maxwell-analytics': ['Maxwell Excel','Supply Chain or Analytics Collaboration','I’d like to discuss an operational data or container-planning challenge.'],
  orqevia: ['ORQEVIA','ORQEVIA / Governed AI Conversation','I’d like to discuss a practical governed-AI use case.'],
};
const intents = {
  role: [careerInquiryType, 'I’d like to discuss an operations intelligence, AI-enabled operations, analytics or cloud support opportunity in Singapore.'],
  collaboration: ['Supply Chain or Analytics Collaboration', 'I’d like to explore a project or collaboration with you.'],
  research: ['Sky Tablet / Research Conversation', 'I’ve explored Sky Tablet’s preserved historical experience and would like to share a question, source or research idea.'],
  hello: ['Professional Inquiry', 'I came across your work and would like to connect.'],
};
export function contactContext(search = '', state = {}) {
  const params = new URLSearchParams(search);
  const key = params.get('source');
  const intent = params.get('intent');
  const [source, inquiryType, message] = (Object.hasOwn(sources, key) ? sources[key] : sources['authority-engine']);
  const selected = intent === 'collaboration' && Object.hasOwn(sources, key) && key !== 'authority-engine' && key !== 'github'
    ? [inquiryType, message]
    : Object.hasOwn(intents, intent) ? intents[intent] : [inquiryType, message];
  return { source, inquiryType: inquiryTypes.includes(state?.inquiryType) ? state.inquiryType : selected[0], message: typeof state?.message === 'string' ? state.message.slice(0,4000) : selected[1] };
}
