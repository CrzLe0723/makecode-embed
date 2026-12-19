/**
 * MakeCode block-rendering integration.
 *
 * Planned integration:
 * - Load the official MakeCode Blocks Embed API in a supported browser context.
 * - Convert supported MakeCode source/project data into rendered SVG.
 * - Return a sanitized, document-ready image representation.
 *
 * Keep renderer-specific browser code in the sidebar/client layer where possible.
 * Do not treat arbitrary user source as trusted HTML.
 */

function validateMakeCodeSource(source) {
  if (typeof source !== 'string' || !source.trim()) {
    throw new Error('MakeCode source must be a non-empty string.');
  }
  return source.trim();
}
