---
description: how to commit changes to github after updates
---

# Commit Workflow

Always run this workflow after making any code changes to ensure updates are pushed to GitHub.

## Steps

// turbo
1. Stage all changes:
```powershell
git add -A
```

// turbo
2. Commit with a descriptive message:
```powershell
git commit -m "feat: <brief description of changes>"
```

// turbo
3. Push to remote:
```powershell
git push
```

## Notes
- Use conventional commit format: `feat:`, `fix:`, `chore:`, `docs:`, `style:`, `refactor:`
- Keep commit messages concise but descriptive
- Always push after committing to keep GitHub in sync
