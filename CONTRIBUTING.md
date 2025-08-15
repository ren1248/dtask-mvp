# Contributing to DeTask

Thank you for your interest in contributing to DeTask! This document provides guidelines and information for contributors.

## 🤝 How to Contribute

### 1. Fork the Repository
- Fork the [DeTask repository](https://github.com/yourusername/dtask-mvp)
- Clone your fork locally
- Add the upstream remote

```bash
git clone https://github.com/YOUR_USERNAME/dtask-mvp.git
cd dtask-mvp
git remote add upstream https://github.com/yourusername/dtask-mvp.git
```

### 2. Create a Feature Branch
```bash
git checkout -b feature/your-feature-name
# or
git checkout -b fix/your-fix-name
```

### 3. Make Your Changes
- Write clean, readable code
- Follow the existing code style
- Add tests for new functionality
- Update documentation as needed

### 4. Commit Your Changes
```bash
git add .
git commit -m "feat: add new feature description"
git commit -m "fix: resolve issue description"
git commit -m "docs: update documentation"
```

### 5. Push and Create a Pull Request
```bash
git push origin feature/your-feature-name
```

Then create a Pull Request on GitHub with a clear description of your changes.

## 📝 Commit Message Convention

We use [Conventional Commits](https://www.conventionalcommits.org/):

- `feat:` - New feature
- `fix:` - Bug fix
- `docs:` - Documentation changes
- `style:` - Code style changes (formatting, etc.)
- `refactor:` - Code refactoring
- `test:` - Adding or updating tests
- `chore:` - Maintenance tasks

## 🧪 Testing

### Smart Contracts
```bash
cd contracts
npx hardhat test
```

### Frontend
```bash
cd frontend
npm run build
```

### Backend
```bash
cd backend
npm start
# Test endpoints manually or with tools like Postman
```

## 🔧 Development Setup

1. **Install Dependencies**
   ```bash
   npm install
   cd backend && npm install
   cd ../frontend && npm install
   cd ../contracts && npm install
   ```

2. **Environment Setup**
   - Copy `.env.example` to `.env` in relevant directories
   - Fill in your API keys and configuration

3. **Start Development Servers**
   ```bash
   # Terminal 1 - Backend
   cd backend && npm start
   
   # Terminal 2 - Frontend
   cd frontend && npx vite --host
   ```

## 📋 Code Style Guidelines

### JavaScript/TypeScript
- Use ES6+ features
- Prefer `const` and `let` over `var`
- Use async/await over Promises
- Follow ESLint configuration

### Solidity
- Use Solidity 0.8.20+
- Follow OpenZeppelin patterns
- Add NatSpec documentation
- Use events for important state changes

### CSS
- Use modern CSS features (Grid, Flexbox)
- Follow BEM methodology
- Keep styles modular and reusable

## 🐛 Reporting Issues

When reporting issues, please include:

1. **Description** - Clear description of the problem
2. **Steps to Reproduce** - Detailed steps to reproduce the issue
3. **Expected Behavior** - What you expected to happen
4. **Actual Behavior** - What actually happened
5. **Environment** - OS, Node.js version, browser version
6. **Screenshots** - If applicable

## 💡 Feature Requests

For feature requests:

1. **Describe the feature** - What problem does it solve?
2. **Use cases** - How would it be used?
3. **Mockups** - Visual examples if applicable
4. **Priority** - How important is this feature?

## 📚 Documentation

Help improve documentation by:

- Fixing typos and grammar
- Adding examples
- Clarifying complex concepts
- Adding missing information

## 🏷️ Labels

We use labels to categorize issues and PRs:

- `good first issue` - Good for newcomers
- `help wanted` - Needs community help
- `bug` - Something isn't working
- `enhancement` - New feature or request
- `documentation` - Documentation improvements
- `blocked` - Blocked by other issues

## 🎯 Getting Help

- **GitHub Issues** - For bugs and feature requests
- **GitHub Discussions** - For questions and general discussion
- **Documentation** - Check the README and code comments first

## 🙏 Recognition

Contributors will be recognized in:

- GitHub contributors list
- Project documentation
- Release notes
- Community acknowledgments

## 📄 License

By contributing to DeTask, you agree that your contributions will be licensed under the MIT License.

---

Thank you for contributing to DeTask! 🚀
