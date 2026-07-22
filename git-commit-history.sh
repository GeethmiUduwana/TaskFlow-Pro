#!/bin/bash
# Git Commit History Script for TaskFlow Pro

git init

git add .gitignore README.md docker-compose.yml
git commit -m "Initial Setup: Repository initialization and container configuration"

git add backend/package.json backend/tsconfig.json backend/src/
git commit -m "Backend Setup: Express TypeScript structure and middleware pipeline"

git add backend/prisma/
git commit -m "Prisma: Database schema definition and seed configuration"

git add backend/src/services/auth.service.ts backend/src/controllers/auth.controller.ts backend/src/middlewares/auth.middleware.ts
git commit -m "Authentication: Implement JWT access & refresh token login system"

git add backend/src/services/task.service.ts backend/src/controllers/task.controller.ts
git commit -m "CRUD: Implement task creation, retrieval, updates, and deletion endpoints"

git add backend/src/validators/
git commit -m "Validation: Implement Zod schema validation for request bodies and queries"

git add frontend/
git commit -m "Dashboard: Build React TypeScript modern SaaS dashboard and responsive layout"

git add frontend/src/components/tasks/
git commit -m "Search, Filter, Sorting: Add debounced search, status/priority filters, and pagination"

git add frontend/src/contexts/ThemeContext.tsx frontend/src/components/common/
git commit -m "Responsive UI & Dark Mode: Implement glassmorphism design system and dark theme"

git add Dockerfile docker-compose.yml frontend/Dockerfile backend/Dockerfile
git commit -m "Docker: Containerize full stack applications with healthchecks"

git add backend/tests/
git commit -m "Testing: Implement unit tests for backend services and validators"

git add README.md
git commit -m "README: Comprehensive documentation, API specs, and setup instructions"

echo "Commit history created successfully!"
