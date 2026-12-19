# MakeCode Embed

A Google Docs add-on project for making Microsoft MakeCode programs easier to document and share.

**Status: early prototype.** The current starter includes a Google Docs-bound Apps Script menu and sidebar that can insert JavaScript / TypeScript source code with monospace formatting. Rendering genuine MakeCode visual blocks and inserting them as images is not implemented yet.

## Current functionality

- Adds a **MakeCode Embed** menu to a Google Doc.
- Opens a sidebar with a source-code input.
- Validates that the input is not empty.
- Inserts source code at the cursor, or at the end of the document when no cursor is available.
- Formats the inserted text in a monospace font.

## Planned functionality

- Render actual MakeCode visual blocks from supported source or project data.
- Preview the rendered blocks in the sidebar.
- Insert the rendered visual into the document.
- Expand support to additional MakeCode targets where practical.

## Development

The Apps Script project is in `src/`. See [Development](docs/development.md) for setup instructions and [Architecture](docs/architecture.md) for the planned design.

## Project status

This is an independent project and is not affiliated with, endorsed by, or sponsored by Microsoft or Google. See [NOTICE.md](NOTICE.md).
