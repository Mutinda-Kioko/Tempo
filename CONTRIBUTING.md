# Contributing to Tempo

Thank you for your interest in contributing to Tempo! This document provides guidelines and instructions for contributing.

## Getting Started

1. Fork the repository
2. Clone your fork: `git clone https://github.com/your-username/tempo.git`
3. Install dependencies: `npm install`
4. Create a branch: `git checkout -b feature/your-feature-name`

## Development Setup

### Prerequisites

- Node.js v16 or higher
- npm or yarn
- Expo CLI (`npm install -g expo-cli`)
- iOS Simulator (macOS) or Android Emulator

### Running the App

```bash
# Start the development server
npm start

# Run on iOS
npm run ios

# Run on Android
npm run android
```

## Code Style

- Use TypeScript for all new code
- Follow existing code conventions
- Use functional components with hooks
- Write clear, descriptive variable and function names
- Add comments for complex logic

## Project Structure

```
src/
├── components/     # Reusable UI components
├── screens/        # Screen components
├── contexts/       # React Context providers
├── services/       # Business logic and external services
├── types/          # TypeScript type definitions
└── utils/          # Utility functions
```

## Making Changes

### Adding Features

1. Create a new branch for your feature
2. Implement your changes
3. Test thoroughly on both iOS and Android
4. Run type checking: `npm run typecheck`
5. Update documentation if needed
6. Submit a pull request

### Fixing Bugs

1. Create an issue describing the bug
2. Reference the issue in your commit
3. Include steps to reproduce
4. Add tests if applicable

## Testing

Before submitting a PR:

1. Test on both iOS and Android
2. Verify notifications work correctly
3. Test recurring reminders
4. Verify data persistence
5. Check type safety: `npm run typecheck`

## Pull Request Process

1. Update README.md with details of changes if needed
2. Ensure all tests pass
3. Update the version number following [SemVer](http://semver.org/)
4. Get approval from maintainers
5. Squash commits before merging

## Commit Messages

Use clear, descriptive commit messages:

- `feat: Add snooze modal component`
- `fix: Resolve notification scheduling issue`
- `docs: Update installation instructions`
- `style: Format code with prettier`
- `refactor: Simplify date utility functions`

## Code of Conduct

- Be respectful and inclusive
- Welcome newcomers
- Provide constructive feedback
- Focus on what is best for the community

## Questions?

Feel free to open an issue for questions or discussions!
