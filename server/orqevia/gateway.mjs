// Internal server-only candidate. No public route imports this module.
import { createProjectBrief } from '../../src/lib/orqevia-studio.mjs';

export const GATEWAY_CONTRACT = 'orqevia.gateway.v1';
export const MAX_OUTPUT_TOKENS = 2048;
export const MAX_INPUT_CHARS = 1200;

const disabled = () => ({ ok: false, code: 'LIVE_INFERENCE_DISABLED' });

// This composition boundary requires trusted, server-side implementations.
// A request body cannot select an account, provider, credentials, budget or enable flag.
export function createGateway({ liveEnabled = false, authenticate, reserve, settle, provider } = {}) {
  return Object.freeze({
    plan({ mode, objective } = {}) {
      return createProjectBrief(mode, objective);
    },
    async generate({ session, mode, objective } = {}) {
      if (liveEnabled !== true || ![authenticate, reserve, settle, provider].every(fn => typeof fn === 'function')) return disabled();
      let brief;
      try { brief = createProjectBrief(mode, objective); } catch { return { ok: false, code: 'INVALID_OBJECTIVE' }; }
      let account;
      try { account = await authenticate(session); } catch { return { ok: false, code: 'AUTH_REQUIRED' }; }
      if (!account || typeof account.id !== 'string' || !account.id || account.canGenerate !== true) return { ok: false, code: 'AUTH_REQUIRED' };
      // Reserve must atomically enforce per-account and global quotas, concurrency and spend.
      // Reservation must cover the maximum allowed cost; an indeterminate outcome stays charged/reserved.
      let ticket;
      try { ticket = await reserve({ accountId: account.id, maxInputChars: MAX_INPUT_CHARS, maxOutputTokens: MAX_OUTPUT_TOKENS }); } catch { return { ok: false, code: 'QUOTA_UNAVAILABLE' }; }
      if (!ticket || typeof ticket.id !== 'string' || !ticket.id) return { ok: false, code: 'QUOTA_UNAVAILABLE' };
      try {
        const result = await provider({ mode: brief.mode, objective: brief.objective, maxOutputTokens: MAX_OUTPUT_TOKENS });
        if (typeof result?.text !== 'string' || !result.text.trim() || result.text.length > 24000) throw new Error('Invalid provider response');
        await settle({ reservationId: ticket.id, outcome: 'completed' });
        // Model output is untrusted text only, never executable code or deployment authority.
        return { ok: true, contract: GATEWAY_CONTRACT, text: result.text, execution: 'not-authorized' };
      } catch {
        // A timeout may still incur provider charges; do not automatically release the budget.
        try { await settle({ reservationId: ticket.id, outcome: 'indeterminate' }); } catch { /* reservation remains held */ }
        return { ok: false, code: 'GENERATION_UNAVAILABLE' };
      }
    },
  });
}
