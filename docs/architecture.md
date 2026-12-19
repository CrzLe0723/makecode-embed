# Architecture

## Goal

MakeCode Embed is a Google Docs extension for rendering, embedding, and documenting Microsoft MakeCode blocks.

## Repository and deployment layout

- The repository root contains documentation, tests, notices, and the clasp configuration example.
- `src/` is the Apps Script project root selected by clasp's `rootDir` setting.
- `src/appsscript.json` is the Apps Script manifest and is pushed with the source files.
- A developer's actual `.clasp.json` is local configuration and should not be committed.

## Initial architecture

- **Google Apps Script** provides the bound-document menu, sidebar host, and document insertion functions.
- **Sidebar.html / Styles.html** provide the user interface.
- **Blocks.js** contains source validation and the boundary for the future MakeCode renderer integration.
- **Docs.js** contains Google Docs insertion helpers.

## Rendering direction

The intended output is a genuine visual representation of MakeCode blocks, preferably as SVG or another document-compatible image format. Investigate Microsoft's official MakeCode Blocks Embed API and verify supported inputs, browser restrictions, and licensing before implementation.

## Security

- Treat pasted source and imported project data as untrusted input.
- Do not inject user-provided source into HTML.
- Validate renderer inputs and avoid exposing credentials or tokens in client-side code.
