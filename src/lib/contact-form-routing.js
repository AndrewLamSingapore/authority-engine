// Keep Maxwell customer enquiries separate from the general Authority Engine inbox.
const DEFAULT_FORM_IDS = Object.freeze({
  authority: 'xljrreep',
  maxwell: 'xvkajngw',
});

export function resolveContactFormId(source, formIds = {}) {
  if (source === 'Maxwell Excel') return formIds.maxwell || DEFAULT_FORM_IDS.maxwell;
  return formIds.authority || DEFAULT_FORM_IDS.authority;
}
