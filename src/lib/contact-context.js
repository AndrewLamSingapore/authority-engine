export const careerInquiryType = 'Operations Intelligence or AI Opportunity';
export const technologyInquiryType = 'Modular Software Technology / Licensing Enquiry';
export const inquiryTypes = [careerInquiryType,technologyInquiryType,'Operations Excellence Opportunity','Supply Chain or Analytics Collaboration','ORQEVIA / Governed AI Conversation','VELYQUA / Water Intelligence','The Portal / Discovery Collaboration','Living Worlds / Creative Collaboration','Sky Tablet / Research Conversation','Professional Inquiry','Maxwell Container Service'];
export function inquiryTypesForSource(source) {
  return source === 'Maxwell Excel'
    ? inquiryTypes.filter(type => type === 'Maxwell Container Service' || type === 'Supply Chain or Analytics Collaboration')
    : inquiryTypes.filter(type => type !== 'Maxwell Container Service');
}
const sources = {
  'authority-engine': ['Authority Engine',careerInquiryType,''],
  github: ['GitHub','Professional Inquiry',''],
  portal: ['The Portal','The Portal / Discovery Collaboration','I’d like to explore a connection or collaboration around The Portal.'],
  velyqua: ['VELYQUA','VELYQUA / Water Intelligence','I’d like to discuss an aquarium or aquaculture monitoring problem and a potential VELYQUA pilot. The current problem is: '],
  'living-worlds': ['Living Worlds','Living Worlds / Creative Collaboration','I’d like to discuss Living Worlds, world-building or a creative collaboration.'],
  'sky-tablet': ['The Sky Tablet','Sky Tablet / Research Conversation','I’d like to share a question, source or collaboration idea about The Sky Tablet.'],
  'maxwell-excel': ['Maxwell Excel','Maxwell Container Service','I’d like to discuss a container-handling requirement.'],
  'maxwell-toolkit': ['Maxwell Excel','Maxwell Container Service','I’d like to discuss an actual container service requirement. The toolkit is a learning demonstration.'],
  'maxwell-analytics': ['Maxwell Excel','Supply Chain or Analytics Collaboration','I’d like to discuss an operational data or container-planning challenge.'],
  orqevia: ['ORQEVIA','ORQEVIA / Governed AI Conversation','I’d like to discuss a practical governed-AI use case.'],
};
const intents = {
  technology: [technologyInquiryType, 'I’d like to discuss a modular software capability, controlled evaluation, integration or potential licensing. My use case is: '],
  role: [careerInquiryType, 'I’d like to discuss an operations intelligence, AI-enabled operations, analytics or cloud support opportunity in Singapore.'],
  collaboration: ['Supply Chain or Analytics Collaboration', 'I’d like to explore a project or collaboration with you.'],
  research: ['Sky Tablet / Research Conversation', 'I’ve explored The Sky Tablet and would like to share a question, source or research idea.'],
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
  const allowed = inquiryTypesForSource(source);
  const compatible = allowed.includes(selected[0]) ? selected : [inquiryType, message];
  return { source, inquiryType: allowed.includes(state?.inquiryType) ? state.inquiryType : compatible[0], message: typeof state?.message === 'string' ? state.message.slice(0,4000) : compatible[1] };
}
