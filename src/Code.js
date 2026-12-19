/**
 * MakeCode Embed — Google Docs entry points.
 * Bound-script menu and sidebar.
 */

function onOpen() {
  DocumentApp.getUi()
    .createMenu('MakeCode Embed')
    .addItem('Open MakeCode Embed', 'showMakeCodeSidebar')
    .addToUi();
}

function showMakeCodeSidebar() {
  const html = HtmlService.createTemplateFromFile('Sidebar')
    .evaluate()
    .setTitle('MakeCode Embed');
  DocumentApp.getUi().showSidebar(html);
}

/** Includes an HTML file in a template. */
function include(filename) {
  return HtmlService.createHtmlOutputFromFile(filename).getContent();
}
