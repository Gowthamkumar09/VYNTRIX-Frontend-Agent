# VYNTRIX-Frontend-Agent

[![VYNTRIX Ecosystem](https://img.shields.io/badge/VYNTRIX-Autonomous%20Agent-22D3EE)](https://github.com/Gowthamkumar09/VYNTRIX)
[![CI](https://github.com/Gowthamkumar09/VYNTRIX-Frontend-Agent/actions/workflows/ci.yml/badge.svg)](https://github.com/Gowthamkumar09/VYNTRIX-Frontend-Agent/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](./LICENSE)

> **Developed and maintained by VYNTRIX AI.**  
> Part of the [VYNTRIX Autonomous Engineering Ecosystem](https://github.com/Gowthamkumar09/VYNTRIX).

## Overview

Audits HTML/JSX frontend views for responsive viewport metadata, accessibility semantics, and interactive hygiene.

## Capabilities

- Scans HTML/TSX files for missing alt attributes, missing viewport meta, and empty buttons
- Reports concrete accessibility improvement recommendations with line context

## Architecture

```text
VYNTRIX-Frontend-Agent/
├── src/
│   ├── agent.mjs          # Core autonomous agent implementation
│   └── cli.mjs            # CLI execution runner
├── test/
│   └── agent.test.mjs     # Automated verification suite (node:test)
├── .github/workflows/ci.yml
├── .env.example
└── package.json
```

## Installation

```bash
git clone https://github.com/Gowthamkumar09/VYNTRIX-Frontend-Agent.git
cd VYNTRIX-Frontend-Agent
cp .env.example .env
npm test
```

## Usage Example

```javascript
import { auditFrontendMarkup } from './src/agent.mjs';
console.log(auditFrontendMarkup('<img src="hero.png">'));
```

CLI execution:

```bash
node src/cli.mjs '{}'
```

## Technologies

- Node.js 24
- ESM
- HTML/ARIA
- node:test

## License

MIT License — Developed and maintained by VYNTRIX AI.
