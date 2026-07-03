# Contributing to Get Support

Thank you for your interest in contributing! This document outlines the process for contributing to the project.

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) 18 or later
- [Git](https://git-scm.com/)
- [tfx-cli](https://github.com/microsoft/tfs-cli) (`npm install -g tfx-cli`)

### Setting Up Your Development Environment

```bash
# Fork and clone the repository
git clone https://github.com/yushiqi-cc/ado-ext-get-support.git
cd ado-ext-get-support

# Install dependencies
npm install

# Start development build
npm run build:dev
```

## Development Workflow

### Branching

- `main` — Stable, releasable code
- Feature branches — `feature/your-feature-name`
- Fix branches — `fix/your-bug-description`

### Making Changes

1. Create a branch from `main`
2. Make your changes
3. Test your changes locally
4. Submit a pull request

### Code Style

- **TypeScript** — All code must be written in TypeScript with strict mode enabled
- **React** — Use functional components with hooks; no class components
- **Formatting** — Follow the existing code style in the project
- **Comments** — Write comments only when the intent is not obvious from the code

### Testing

Before submitting a pull request:

1. Run `npm run build` to ensure the project compiles without errors
2. Package the extension with `npm run package:dev`
3. [Install the extension](https://learn.microsoft.com/en-us/azure/devops/extend/develop/install-dev-extension) in a test Azure DevOps organization
4. Verify both the project-level view and organization-level admin panel work correctly

## Pull Request Process

1. Update the README.md if your changes affect usage or setup
2. Make sure the build passes
3. Reference any related issues in your PR description
4. A maintainer will review your PR and may request changes

## Reporting Issues

When reporting issues, please include:

- A clear description of the problem
- Steps to reproduce
- Expected behavior
- Actual behavior
- Azure DevOps environment details (Cloud vs Server, version)
- Browser and version (if applicable)

## Feature Requests

Feature requests are welcome! Please open an issue with:

- A clear description of the feature
- The use case it addresses
- Any relevant examples or mockups

## License

By contributing, you agree that your contributions will be licensed under the MIT License.