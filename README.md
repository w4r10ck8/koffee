# Koffee

Next.js + TypeScript + Tailwind + shadcn web application.

---

## Agent-Homebase Quick Start

Your project is now configured with agent-homebase — an AI-assisted development workflow using specialized agents for planning, execution, and quality assurance.

### Core Agents

| Agent          | Purpose                    | When to Use                                        |
| -------------- | -------------------------- | -------------------------------------------------- |
| `@planner`     | Sprint planning & scoping  | "Plan this feature" / "Draft a sprint"             |
| `@sprint-lead` | Execute sprints end-to-end | "Run sprint" / "Kick off Sprint 001"               |
| `@qa`          | Run quality pipeline       | "Run tests" / "Check coverage"                     |
| `@reviewer`    | Code review                | "Review this PR" / "Review commit range"           |
| `@a11y`        | Accessibility audit        | "Check accessibility" / "Run a11y audit"           |
| `@docs`        | Documentation sync         | "Update docs" / "Post-sprint docs"                 |
| `@bug`         | Log bugs                   | "Log a bug" / "Report this issue"                  |
| `@architect`   | Design decisions           | "Write an ADR for X" / "How should we architect Y" |
| `@pm`          | Feature validation         | "Should we build this" / "Validate this idea"      |
| `@researcher`  | Research patterns          | "How do other apps solve X"                        |
| `@perf`        | Performance audit          | "Check bundle size" / "Performance audit"          |
| `@security`    | Security audit             | "Security scan" / "Check for vulnerabilities"      |

### First Steps

1. **Fill in your conventions**  
   Edit `docs/planning/_memory/architecture.md` and `docs/planning/_memory/conventions.md` with your preferred patterns. The agents will follow these.

2. **Define your vision**  
   Add to `docs/NON_GOALS.md` — what you explicitly won't build. This prevents scope creep.

3. **Plan your first sprint**  
   Ask `@planner` to help scope your first feature or setup tasks.

### Directory Structure

```
koffee/
├── .github/
│   ├── agents/          # VS Code agent wrappers
│   ├── skills/          # Agent skill definitions
│   └── instructions/    # Shared instruction files
├── docs/
│   ├── planning/        # Roadmap, backlog, sprints
│   ├── architecture/    # ADRs, design decisions
│   ├── development/     # Technical debt, guides
│   └── security/        # Security changelog, hashes
├── sprints/             # Active sprint plans (created as you go)
├── src/                 # Your Next.js app (to be created)
└── project.config.yml   # Agent configuration
```

### Configuration

Your agent configuration is in `project.config.yml`. Key settings:

- **Team:** CTO name set to "Jay" (used in approval markers)
- **Platform:** Both VS Code and Claude Code
- **Quality:** 80% store coverage, 60% web coverage
- **Deployment:** Azure Static Web Apps

### Next Steps

1. Initialize your Next.js app:

   ```bash
   npx create-next-app@latest . --typescript --tailwind --app --src-dir
   ```

2. Set up shadcn:

   ```bash
   npx shadcn@latest init
   ```

3. Install dependencies and configure:

   ```bash
   npm install
   ```

4. Ask `@planner` to help plan your first sprint!

### Learning More

- **Agent Skills:** See `.github/skills/*/SKILL.md` for what each agent can do
- **Instructions:** See `.github/instructions/*.md` for project conventions
- **Planning Docs:** Start in `docs/planning/` to understand the workflow

---

## Development

```bash
# Development server
npm run dev

# Build
npm run build

# Tests (configure these as you add testing)
npm test
npm run test:e2e
npm run test:coverage

# Quality checks
npm run lint
npm run typecheck
```

---

## Contributing

This project uses agent-assisted development. Before contributing:

1. Read `docs/planning/_memory/conventions.md` for code standards
2. Check `docs/NON_GOALS.md` for out-of-scope work
3. Review `docs/architecture/DECISIONS.md` for architectural constraints

---

**Built with agent-homebase** 🤖
