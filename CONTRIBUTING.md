# Contributing to Sweet Shop Management System

Thank you for your interest in contributing to the Sweet Shop Management System! This document provides guidelines and information for contributors.

## 🤝 How to Contribute

### Reporting Issues

1. Check existing issues to avoid duplicates
2. Use the issue template when creating new issues
3. Provide detailed information including:
   - Steps to reproduce
   - Expected behavior
   - Actual behavior
   - Environment details
   - Screenshots (if applicable)

### Submitting Changes

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/your-feature-name`
3. Make your changes following our coding standards
4. Write or update tests for your changes
5. Ensure all tests pass: `npm test`
6. Commit your changes with descriptive messages
7. Push to your fork: `git push origin feature/your-feature-name`
8. Submit a pull request

## 📋 Development Setup

### Prerequisites
- Node.js 18+
- PostgreSQL
- Git

### Setup Steps
1. Clone your fork: `git clone https://github.com/your-username/SweetShop.git`
2. Install backend dependencies: `cd backend && npm install`
3. Install frontend dependencies: `cd ../frontend && npm install`
4. Set up environment variables (see `.env.example` files)
5. Run database migrations: `cd backend && npx prisma migrate dev`
6. Seed the database: `npm run seed`
7. Start development servers: Use `start-dev.bat` or run manually

## 🧪 Testing

### Running Tests
- Backend tests: `cd backend && npm test`
- Test coverage: `cd backend && npm run test:coverage`
- All tests: Run `run-tests.bat`

### Writing Tests
- Follow TDD principles (Red-Green-Refactor)
- Write unit tests for services and utilities
- Write integration tests for API endpoints
- Maintain test coverage above 80%

## 📝 Coding Standards

### Backend (Node.js/TypeScript)
- Use TypeScript for type safety
- Follow ESLint configuration
- Use Prettier for code formatting
- Write JSDoc comments for public APIs
- Use meaningful variable and function names
- Keep functions small and focused

### Frontend (React/TypeScript)
- Use functional components with hooks
- Follow React best practices
- Use TypeScript interfaces for props
- Keep components small and reusable
- Use Tailwind CSS for styling
- Follow accessibility guidelines

### Database
- Use Prisma for database operations
- Write migrations for schema changes
- Use descriptive field names
- Add proper indexes for performance

## 🎯 Pull Request Guidelines

### Before Submitting
- [ ] Tests pass locally
- [ ] Code follows style guidelines
- [ ] Documentation is updated
- [ ] Commit messages are descriptive
- [ ] No merge conflicts

### PR Description Template
```markdown
## Description
Brief description of changes

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change
- [ ] Documentation update

## Testing
- [ ] Unit tests added/updated
- [ ] Integration tests added/updated
- [ ] Manual testing completed

## Screenshots (if applicable)
Add screenshots for UI changes

## AI Usage
Describe any AI tools used and how they were used
```

## 🤖 AI Usage Guidelines

When using AI tools in development:

1. **Transparency**: Always document AI usage in commits
2. **Review**: Manually review all AI-generated code
3. **Testing**: Ensure AI-generated code is properly tested
4. **Attribution**: Use co-author tags in commits when appropriate

### Commit Message Format with AI
```
feat: Add user authentication endpoint

Implemented JWT-based authentication with role-based access control.
Used Amazon Q Developer for initial boilerplate generation.

Co-authored-by: Amazon Q Developer <amazonq@amazon.com>
```

## 📚 Resources

### Documentation
- [React Documentation](https://reactjs.org/docs)
- [TypeScript Handbook](https://www.typescriptlang.org/docs)
- [Prisma Documentation](https://www.prisma.io/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)

### Tools
- [VS Code](https://code.visualstudio.com/) - Recommended editor
- [Postman](https://www.postman.com/) - API testing
- [Prisma Studio](https://www.prisma.io/studio) - Database GUI

## 🏷️ Issue Labels

- `bug` - Something isn't working
- `enhancement` - New feature or request
- `documentation` - Improvements or additions to documentation
- `good first issue` - Good for newcomers
- `help wanted` - Extra attention is needed
- `ai-assisted` - Issue involves AI tool usage

## 📞 Getting Help

- Create an issue for bugs or feature requests
- Join our discussions for questions
- Check existing documentation first
- Be respectful and constructive in all interactions

## 📄 License

By contributing, you agree that your contributions will be licensed under the MIT License.

Thank you for contributing to Sweet Shop Management System! 🍭