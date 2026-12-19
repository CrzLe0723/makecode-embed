/**
 * Google Docs insertion helpers.
 */

/**
 * Inserts source code at the current cursor, or at the end of the
 * document when no cursor is available. Only the inserted text element
 * receives monospace formatting.
 *
 * @param {string} source MakeCode JavaScript / TypeScript source.
 * @return {string} Status message for the sidebar.
 */
function insertSourceCode(source) {
  const code = validateMakeCodeSource(source);
  const doc = DocumentApp.getActiveDocument();
  const cursor = doc.getCursor();

  let insertedText;

  if (cursor) {
    insertedText = cursor.insertText(code);

    if (!insertedText) {
      throw new Error('Place the cursor inside a paragraph where text can be inserted.');
    }
  } else {
    const paragraph = doc.getBody().appendParagraph(code);
    insertedText = paragraph.editAsText();
  }

  // Position.insertText() creates a new Text element containing only
  // the inserted text, so its character offsets begin at zero.
  insertedText
    .setFontFamily(0, code.length - 1, 'Consolas')
    .setFontSize(0, code.length - 1, 9);

  return 'Source code inserted.';
}
