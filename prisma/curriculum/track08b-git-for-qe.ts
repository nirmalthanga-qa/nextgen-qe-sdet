import type { SeedTrack } from "./types";

export const track08bGitForQe: SeedTrack = {
  slug: "git-for-quality-engineers",
  title: "Git Commands for Quality Engineers",
  description:
    "Complete 7-chapter Git syllabus for Quality Engineers & SDETs: Core Setup & Daily Workflow, Branching & Merging, Inspecting History & git bisect, Undoing Changes & Stashing, Rebasing & Cherry-Picking, Conflict Resolution & Hygiene, and Hooks, Worktrees & CI/CD Integration.",
  orderIndex: 8,
  isPublished: true,
  lessons: [
    {
      slug: "git-ch1-core-setup-and-daily-workflow",
      title: "1. Core Setup & Daily Workflow (Basics)",
      orderIndex: 1,
      isPublished: true,
      contentMd: `### Configuration, Repository Lifecycle & The Three States
- **Config:** \`git config --global user.name\`, \`user.email\`, \`init.defaultBranch main\`, \`core.autocrlf\` (critical across Windows & macOS QA teams), and SSH keys.
- **Repo Lifecycle:** \`git init\`, \`git clone <url>\`, and shallow clones (\`git clone --depth 1\` for faster CI runs).
- **The Three States:** \`Working Directory → Staging Area (Index) → Local Repository\`.
- **Daily Commands:** \`git status\`, \`git add <file>\` / \`git add -p\` (interactive hunk staging), \`git commit -m "..."\`, \`git push\`, \`git pull\`, and \`git fetch\` (safer than blind \`pull\`).`,
      codeSnippet: `git config --global init.defaultBranch main
git clone --depth 1 https://github.com/nirmalthanga-qa/nextgen-qe-sdet.git
git status && git add -p && git commit -m "test: add smoke check"`,
    },
    {
      slug: "git-ch2-branching-merging-collaboration",
      title: "2. Branching, Merging & Collaboration (Basics to Intermediate)",
      orderIndex: 2,
      isPublished: true,
      contentMd: `### Branches, Merging, Remote Tracking & PRs
- **Branching:** \`git branch\`, \`git switch -c <branch>\`, \`git branch -d / -D\`, \`git push origin --delete <branch>\`.
- **Merging:** \`git merge <branch>\`, fast-forward vs. 3-way merge commits, and \`git merge --no-ff\`.
- **Remote Tracking:** \`git remote -v\`, \`git push -u origin <branch>\`, \`git fetch --prune\`.
- **PRs & Reviews:** Keep test PRs small and atomic (separate framework refactors from new test specs) and squash-merge to keep \`main\` clean.`,
      codeSnippet: `git switch -c test/curriculum-e2e
git push -u origin test/curriculum-e2e
git fetch --prune`,
    },
    {
      slug: "git-ch3-inspecting-history-and-debugging",
      title: "3. Inspecting History & Debugging Regressions (Intermediate)",
      orderIndex: 3,
      isPublished: true,
      contentMd: `### \`git log\`, \`git diff\`, \`git blame\` & \`git bisect\`
- **History:** \`git log --oneline --graph --decorate --all\`, filter by \`--author\`, \`--since\`, or \`git log -p <file>\`.
- **Comparing Changes:** \`git diff\` (working vs. staged), \`git diff --staged\` (staged vs. HEAD), \`git diff main..feature-branch\`.
- **Ownership:** \`git blame <file>\` to trace who modified a flaky locator or assertion.
- **Pinpointing Regressions:** Automate binary search with **\`git bisect run npx playwright test e2e/tests/ui/login.spec.ts\`** to find the exact commit that broke a test!`,
      codeSnippet: `git bisect start
git bisect bad HEAD
git bisect good v1.0.0
git bisect run npx playwright test e2e/tests/ui/learner-journey.spec.ts
git bisect reset`,
    },
    {
      slug: "git-ch4-undoing-changes-and-stashing",
      title: "4. Undoing Changes & Stashing (Intermediate)",
      orderIndex: 4,
      isPublished: true,
      contentMd: `### Stashing, Restoring, Reset vs. Revert, Amend & \`reflog\`
- **Stashing WIP:** \`git stash push -m "wip"\`, \`git stash -u\` (include untracked), \`git stash list\`, \`pop\` vs. \`apply\`, \`drop\`.
- **Discarding Edits:** \`git restore <file>\` and \`git restore --staged <file>\`.
- **Reset vs. Revert:** \`git reset --soft / --mixed / --hard HEAD~1\` (local unpushed commits only) vs. **\`git revert <commit>\`** (safe inverse commit on shared branches).
- **Amending & Safety Net:** \`git commit --amend\` before pushing, and **\`git reflog\`** to recover lost commits or deleted branches.`,
      codeSnippet: `git stash push -u -m "wip: mobilewright test"
git revert <bad-shared-commit-sha>
git reflog`,
    },
    {
      slug: "git-ch5-rebasing-cherry-picking-clean-history",
      title: "5. Rebasing, Cherry-Picking & Clean History (Intermediate to Advanced)",
      orderIndex: 5,
      isPublished: true,
      contentMd: `### Linear History, Interactive Rebase, Cherry-Pick & Tags
- **Rebasing:** \`git rebase main\` replays your branch onto latest \`main\`; always push rebased feature branches with **\`git push --force-with-lease\`** (never bare \`--force\`).
- **Interactive Rebase (\`git rebase -i\`):** Squash/fixup/reword noisy debug commits before opening a PR.
- **Cherry-Pick (\`git cherry-pick <commit>\`):** Port a single test fix to a release branch without merging unrelated commits.
- **Release Tags:** \`git tag -a v1.2.0 -m "Verified release"\` and \`git push --tags\`.`,
      codeSnippet: `git fetch origin
git rebase origin/main
git push --force-with-lease`,
    },
    {
      slug: "git-ch6-conflict-resolution-and-sdet-hygiene",
      title: "6. Conflict Resolution & SDET-Specific Hygiene (Advanced)",
      orderIndex: 6,
      isPublished: true,
      contentMd: `### Conflicts, \`.gitignore\`, Git LFS & Secret Hygiene
- **Merge Conflicts:** Resolve \`<<<<<<<\`, \`=======\`, \`>>>>>>>\` markers in shared Page Objects and lockfiles, or abort safely via \`git merge --abort\` / \`git rebase --abort\`.
- **\`.gitignore\` Discipline:** Never commit \`playwright-report/\`, \`test-results/\`, \`allure-results/\`, screenshots, videos, \`node_modules/\`, \`.venv/\`, or \`.env\`.
- **Git LFS & Secret Hygiene:** Use Git LFS for visual regression binaries; if a secret leaks, **rotate it immediately** and scrub history.`,
      codeSnippet: `# Essential SDET .gitignore entries
playwright-report/
test-results/
blob-report/
e2e/.auth/
.env`,
    },
    {
      slug: "git-ch7-hooks-worktrees-and-cicd",
      title: "7. Hooks, Worktrees & CI/CD Integration (Advanced)",
      orderIndex: 7,
      isPublished: true,
      contentMd: `### Git Hooks, Worktrees & Impacted Test Selection
- **Git Hooks (Husky / \`pre-commit\`):** Run ESLint/Ruff, \`tsc --noEmit\`, Prettier, and secret scanners automatically before every commit.
- **Git Worktrees (\`git worktree add\`):** Check out multiple branches into separate directories simultaneously — run a full regression on \`main\` while authoring new tests on a feature branch!
- **CI Triggers & Smart Selection:** Use \`git diff --name-only origin/main...HEAD\` in CI to run only impacted test specs.`,
      codeSnippet: `# Open a second worktree for main while staying on your feature branch
git worktree add ../nextgen-qe-main main
git diff --name-only origin/main...HEAD`,
      quiz: {
        title: "Git Commands for Quality Engineers Mastery Check",
        questions: [
          {
            question: "Which command safely undoes a commit that has ALREADY been pushed to a shared `main` branch?",
            options: ["git reset --hard HEAD~1", "git revert <commit>", "git push --force", "git clean -fd"],
            correctIndex: 1,
            explanation: "`git revert` creates a new inverse commit without rewriting shared team history.",
          },
          {
            question: "Which Git command automates binary search with a Playwright command to find the exact commit that broke a test?",
            options: ["git blame", "git bisect run", "git stash pop", "git cherry-pick"],
            correctIndex: 1,
            explanation: "`git bisect run <test-cmd>` performs an automated binary search across commit history.",
          },
        ],
      },
    },
  ],
};
