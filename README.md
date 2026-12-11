# CmdLang CLI

This project contains a command-line tool for validating and generating TypeScript command-line applications from `.cmds` schema files.

## Features

- Parses a `.cmds` file with an ANTLR-generated lexer and parser.
- Validates command, option, argument, and app definitions.
- Generates a TypeScript CLI project containing Commander configuration and command action stubs.
- Supports a dry run and optional overwriting of existing generated files.
- Includes Jest tests and a VS Code extension workspace for command-language support.

## Requirements

- Node.js and npm
- TypeScript-compatible command prompt or terminal

## Setup

```bash
git clone <your-github-repository-url>
cd stc.blatt05
npm install
npm run build
npm test
```

To use the CLI locally, install the package from the project directory:

```bash
npm link
```

## Usage

Validate a schema:

```bash
cmdlang validate ./tests/cmdlang/res/Converter.cmds
```

Preview generated files without writing them:

```bash
cmdlang generate ./tests/cmdlang/res/Converter.cmds --outFolder ./generated --dry
```

Generate a project:

```bash
cmdlang generate ./tests/cmdlang/res/Converter.cmds --outFolder ./generated
```

Use `--overwrite` to replace files that already exist. The generator writes package metadata, TypeScript configuration, a launcher, and command action files into the selected output folder.

## Development

- `npm run antlr` regenerates parser sources from `src/cmdlang/Commands.g4`.
- `npm run build` runs grammar generation, TypeScript compilation, and file copying.
- `npm test` runs the Jest test suite.
- `npm run clean` removes generated build and coverage files.
