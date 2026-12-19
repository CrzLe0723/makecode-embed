/**
 * Google Docs insertion helpers.
 */

/**
 * Inserts source code as a monospace paragraph at the current cursor,
 * or at the end of the document when no cursor is available.
 *
 * @param {string} source MakeCode JavaScript / TypeScript source.
 * @return {string} Status message for the sidebar.
 */
function insertSourceCode(source) {
  const code = validateMakeCodeSource(source);
  const doc = DocumentApp.getActiveDocument();
  const cursor = doc.getCursor();

  let paragraph;
  if (cursor) {
    const element = cursor.insertText(code);
    paragraph = element ? element.getParent() : null;
  }

  if (!paragraph || paragraph.getType() !== DocumentApp.ElementType.PARAGRAPH) {
    paragraph = doc.getBody().appendParagraph(code);
  }

  paragraph.editAsText()
    .setFontFamily('Consolas')
    .setFontSize(9);

  return 'Source code inserted. Visual block rendering is planned next.';
}
