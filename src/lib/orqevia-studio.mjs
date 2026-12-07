// Keyless public studio: deterministic, portable project specifications.
export const STUDIO_MODES = Object.freeze([
  { id: 'app', name: 'Create an app', sample: 'Create an inventory dashboard for a small logistics team.', output: 'Application brief', steps: ['Define users, screens and required data.', 'Choose a minimal workflow and acceptance criteria.', 'Review the architecture and deployment requirements.'], screens: ['Overview', 'Records', 'Settings'], checks: ['A user can identify the primary action.', 'Records have a defined owner and validation rule.', 'Access and persistence are reviewed before deployment.'] },
  { id: 'workflow', name: 'Automate work', sample: 'Automate the preparation of a daily operations handover.', output: 'Workflow brief', steps: ['Identify the trigger, inputs and expected output.', 'Map approvals, exceptions and recovery.', 'Measure the current process before a controlled pilot.'], screens: ['Trigger', 'Review queue', 'Run history'], checks: ['Inputs and expected outputs are documented.', 'Consequential actions require approval.', 'A failed run has a recovery path.'] },
  { id: 'research', name: 'Explore intelligence', sample: 'Compare evidence for two competing business decisions.', output: 'Research brief', steps: ['Define the question and source requirements.', 'Separate findings, uncertainty and assumptions.', 'Specify a reviewable decision record.'], screens: ['Question', 'Evidence register', 'Decision record'], checks: ['Sources can be inspected.', 'Uncertainty and missing evidence are visible.', 'A reviewer can trace the decision to its evidence.'] },
].map(mode => Object.freeze({...mode, steps: Object.freeze(mode.steps), screens: Object.freeze(mode.screens), checks: Object.freeze(mode.checks)})));

export function createProjectBrief(modeId, input) {
  const mode = STUDIO_MODES.find(item => item.id === modeId);
  if (!mode || typeof input !== 'string' || !input.trim() || input.length > 1200) {
    throw new RangeError('Choose a project type and enter an objective of 1–1200 characters.');
  }
  return {
    schema: 'orqevia.project-brief.v1', provenance: 'deterministic-template',
    mode: mode.id, output: mode.output, objective: input.trim(),
    steps: [...mode.steps], screens: [...mode.screens], acceptance: [...mode.checks],
    execution: 'not-authorized', provider: null,
  };
}

export function serializeProjectBrief(brief) {
  // Reconstruct rather than accepting additional fields or provider claims.
  return JSON.stringify(createProjectBrief(brief.mode, brief.objective), null, 2) + '\n';
}
