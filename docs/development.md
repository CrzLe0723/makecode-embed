# Development

## Current starter

The Apps Script starter provides a **MakeCode Embed** menu and sidebar. It can insert entered source code into the active document using monospace formatting.

Visual block rendering is not implemented yet.

## Local workflow

1. Create or open the Apps Script project bound to a Google Doc.
2. Add the files from `src/` to the Apps Script project (Apps Script's editor uses file names without the `.js` suffix for script files).
3. Copy `appsscript.json` into the Apps Script manifest after enabling **Show "appsscript.json" manifest file in editor settings**.
4. Reload the Google Doc and choose **MakeCode Embed → Open MakeCode Embed**.
5. Test insertion in a disposable document first.

## Future milestones

1. Integrate the official MakeCode block renderer.
2. Convert supported MakeCode source or project data into block visuals.
3. Preview the rendered result in the sidebar.
4. Insert generated SVG/image output into Google Docs.
5. Add support for additional MakeCode targets where practical.
