/**
 * Google Docs insertion helpers.
 */

/**
 * Inserts source code at the current cursor, or at the end of the
 * document when no cursor is available. Only the inserted characters
 * receive monospace formatting.
 *
 * @param {string} source MakeCode JavaScript / TypeScript source.
 * @return {string} Status message for the sidebar.
 */
function insertSourceCode(source) {
  const code = validateMakeCodeSource(source);
  const doc = DocumentApp.getActiveDocument();
  const cursor = doc.getCursor();

  let insertedText;
  let startOffset;

  if (cursor) {
    startOffset = cursor.getSurroundingTextOffset();
    insertedText = cursor.insertText(code);

    if (!insertedText) {
      throw new Error('Place the cursor inside a paragraph where text can be inserted.');
    }
  } else {
    const paragraph = doc.getBody().appendParagraph(code);
    insertedText = paragraph.editAsText();
    startOffset = 0;
  }

  const endOffset = startOffset + code.length - 1;
  insertedText
    .setFontFamily(startOffset, endOffset, 'Consolas')
    .setFontSize(startOffset, endOffset, 9);

  return 'Source code inserted.';
}
