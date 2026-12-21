# CONTRIBUTING

Thank you for considering contributing to ```auth```

We welcome bug reports, feature suggestions, documentation improvements, and code contributions.

## Getting Started

1. Fork this repository.
2. Clone your fork.
3. Install the dependencies.
4. Create a new branch.
5. Make your changes.
6. Test your changes.
7. Submit a pull request.

## Local Development

```bash
git clone https://github.com/frogwhoeats/auth.git
cd auth

npm install
npm run dev
```

Create a `.env.local` file using `.env.example`
as a reference.

Never commit secrets, API keys, OAuth credentials, or database passwords.

## Branch Naming

Use descriptive branch names:

- `feature/google-oauth`
- `feature/session-management`
- `fix/login-validation`
- `docs/update-readme`
- `refactor/auth-service`

## Commit Messages

Write clear and meaningful commit messages.

Examples:

- feat: add Google OAuth authentication
- fix: handle expired JWT tokens
- docs: update installation instructions
- refactor: improve session management

## Pull Requests

1. Keep PRs focused on a single change.
2. Explain what you changed and why.
3. Include testing details.
4. Link related issues.
5. Ensure linting and builds pass.

Thank you for contributing!
