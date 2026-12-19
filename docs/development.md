# Development

## Project layout

The repository keeps documentation and tests at the top level. The `src/` directory is the Apps Script project root:

- `src/Code.js`
- `src/Sidebar.html`
- `src/Styles.html`
- `src/Blocks.js`
- `src/Docs.js`
- `src/appsscript.json`

The `.clasp.json.example` file shows the local clasp configuration. It points clasp at `src/` using `rootDir`. Do not commit your personal `.clasp.json`; create it locally from the example and enter the Script ID for your own Apps Script project.

## Connect to a Google Doc

1. Open the Google Doc where you want to use MakeCode Embed.
2. Select **Extensions → Apps Script** to create/open its bound Apps Script project.
3. In the Apps Script editor, open **Project Settings** and copy the **Script ID**.
4. Install clasp and sign in with the Google account that owns or can edit the script:
   ```sh
   npm install -g @google/clasp
   clasp login
   ```
5. In the repository root, copy `.clasp.json.example` to `.clasp.json` and replace `YOUR_SCRIPT_ID` with the Script ID from step 3.
6. Push the project files:
   ```sh
   clasp push
   ```
7. Reload the Google Doc and choose **MakeCode Embed → Open MakeCode Embed**.

If clasp reports that the local and remote projects differ, inspect the proposed changes before confirming an overwrite. The source of truth for this repository is the checked-in content under `src/`.

## Current starter

The Apps Script starter provides a **MakeCode Embed** menu and sidebar. It can insert entered source code into the active document using monospace formatting. Only the inserted text range is formatted.

Visual block rendering is not implemented yet.

## Future milestones

1. Integrate the official MakeCode block renderer.
2. Convert supported MakeCode source or project data into block visuals.
3. Preview the rendered result in the sidebar.
4. Insert generated SVG/image output into Google Docs.
5. Add support for additional MakeCode targets where practical.
