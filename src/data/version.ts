/**
 * Build tag from the play URL (?v=…). One bundle serves every tag; behaviour
 * that is still awaiting Nick's approval is gated on its tag so ?v=night3
 * (and the bare URL) keep playing exactly as night3.
 */
function readTag(): string {
  try {
    return new URLSearchParams(globalThis.location?.search ?? '').get('v') ?? '';
  } catch {
    return '';
  }
}

export const BUILD_TAG = readTag();

/** survey2: Chief's Survey v1 brief (Oct 19). */
export const SURVEY_V2 = BUILD_TAG === 'survey2' || BUILD_TAG === 'survey3';

/**
 * survey3: issues #2 + #3 on top of survey2 — Gate on any courtyard tile
 * (not a wall edge) and a readable Ready-locked toast. Includes all survey2
 * behaviour; ?v=survey2 itself is unchanged (SURVEY_V3 is false there).
 */
export const SURVEY_V3 = BUILD_TAG === 'survey3';
