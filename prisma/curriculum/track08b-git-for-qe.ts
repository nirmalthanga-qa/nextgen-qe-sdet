import type { SeedTrack } from "./types";

export const track08bGitForQe: SeedTrack = {
  slug: "git-for-quality-engineers",
  title: "Git Commands for Quality Engineers",
  description:
    "Complete 7-chapter Git syllabus for Quality Engineers & SDETs with 4–5 practical examples in every chapter.",
  orderIndex: 8,
  isPublished: true,
  lessons: [
    {
      slug: "git-ch1-core-setup-and-daily-workflow",
      title: "1. Core Setup & Daily Workflow (Basics)",
      orderIndex: 1,
      isPublished: true,
      contentMd: `### Config, Shallow Clones, Three States & Daily Commands
Master \`user.name/email\`, \`init.defaultBranch main\`, \`core.autocrlf\`, SSH keys, \`git clone --depth 1\`, Working Tree → Staging → Repo, \`git add -p\`, and \`git fetch\` vs. \`git pull\`.

### Practical Examples (4 Daily Git Workflows)
1. **Example 1 — Cross-OS Line Ending Setup (\`core.autocrlf\`).**
2. **Example 2 — Fast CI Shallow Clone (\`git clone --depth 1\`).**
3. **Example 3 — Staging Only Clean Assertions via \`git add -p\`.**
4. **Example 4 — Safe Sync with \`git fetch\` Before Merging.**`,
      codeSnippet: `git config --global init.defaultBranch main
git clone --depth 1 https://github.com/nirmalthanga-qa/nextgen-qe-sdet.git
git status && git add -p && git commit -m "test: add playground checks"`,
    },
    {
      slug: "git-ch2-branching-merging-collaboration",
      title: "2. Branching, Merging & Collaboration (Basics to Intermediate)",
      orderIndex: 2,
      isPublished: true,
      contentMd: `### Branches, Merge Strategies, Remote Tracking & Atomic PRs
Use \`git switch -c\`, fast-forward vs. 3-way merge, \`git push -u origin\`, \`git fetch --prune\`, small atomic PRs, and squash-merging.

### Practical Examples (4 Branching & PR Patterns)
1. **Example 1 — Creating a Feature Test Branch (\`git switch -c test/curriculum-a11y\`).**
2. **Example 2 — Setting Upstream & Opening a Focused PR.**
3. **Example 3 — Pruning Deleted Remote Branches (\`git fetch --prune\`).**
4. **Example 4 — Deleting Merged Local & Remote Branches Cleanly.**`,
      codeSnippet: `git switch -c test/curriculum-a11y
git push -u origin test/curriculum-a11y
git fetch --prune && git branch -d test/curriculum-a11y`,
    },
    {
      slug: "git-ch3-inspecting-history-and-debugging",
      title: "3. Inspecting History & Debugging Regressions (Intermediate)",
      orderIndex: 3,
      isPublished: true,
      contentMd: `### \`git log\`, \`git diff\`, \`git blame\` & Automated \`git bisect run\`
Filter history by author/date/file, compare branches with \`git diff main..branch\`, trace locator changes via \`git blame\`, and automate regression hunting with \`git bisect run\`.

### Practical Examples (4 Debugging Commands)
1. **Example 1 — Visual Commit Graph (\`git log --oneline --graph --decorate -n 15\`).**
2. **Example 2 — Comparing Staged Changes Before Commit (\`git diff --staged\`).**
3. **Example 3 — Finding Who Changed a Flaky Locator (\`git blame e2e/pages/LoginPage.ts\`).**
4. **Example 4 — Automated Binary Search with \`git bisect run npx playwright test\`.**`,
      codeSnippet: `git bisect start HEAD v1.0.0
git bisect run npx playwright test e2e/tests/ui/learner-journey.spec.ts
git bisect reset`,
    },
    {
      slug: "git-ch4-undoing-changes-and-stashing",
      title: "4. Undoing Changes & Stashing (Intermediate)",
      orderIndex: 4,
      isPublished: true,
      contentMd: `### Stashing, \`git restore\`, \`reset\` vs. \`revert\`, \`--amend\` & \`reflog\`
Shelve WIP edits with \`git stash push -u -m "..."\`, unstage with \`git restore --staged\`, use \`reset\` only locally, use \`git revert\` on shared branches, and recover lost commits with \`git reflog\`.

### Practical Examples (5 Safe Undo Scenarios)
1. **Example 1 — Stashing Untracked New Specs Before a Hotfix (\`git stash push -u -m "wip"\`).**
2. **Example 2 — Unstaging an Accidental \`.env\` File (\`git restore --staged .env\`).**
3. **Example 3 — Fixing a Commit Message Typo Before Push (\`git commit --amend\`).**
4. **Example 4 — Safely Undoing a Pushed Bad Commit (\`git revert <sha>\`).**
5. **Example 5 — Recovering a Deleted Branch via \`git reflog\`.**`,
      codeSnippet: `git stash push -u -m "wip: playground tests"
git restore --staged .env
git revert <bad-sha>
git reflog -n 10`,
    },
    {
      slug: "git-ch5-rebasing-cherry-picking-clean-history",
      title: "5. Rebasing, Cherry-Picking & Clean History (Intermediate to Advanced)",
      orderIndex: 5,
      isPublished: true,
      contentMd: `### Linear Rebase, Interactive Squash, Cherry-Pick & Release Tags
Keep PR history linear with \`git rebase main\` + \`git push --force-with-lease\`, squash debug commits with \`git rebase -i\`, port fixes with \`git cherry-pick\`, and tag verified releases.

### Practical Examples (4 Clean History Workflows)
1. **Example 1 — Rebasing Feature Branch onto Latest \`origin/main\`.**
2. **Example 2 — Safe Force Push (\`--force-with-lease\`, Never Bare \`--force\`).**
3. **Example 3 — Porting a Single Test Fix to a Release Branch (\`git cherry-pick\`).**
4. **Example 4 — Tagging a Verified QA Release (\`git tag -a v1.2.0 -m "..."\`).**`,
      codeSnippet: `git fetch origin && git rebase origin/main
git push --force-with-lease
git tag -a v1.2.0 -m "Verified 49/49 E2E pass" && git push --tags`,
    },
    {
      slug: "git-ch6-conflict-resolution-and-sdet-hygiene",
      title: "6. Conflict Resolution & SDET-Specific Hygiene (Advanced)",
      orderIndex: 6,
      isPublished: true,
      contentMd: `### Merge Conflicts, \`.gitignore\`, Git LFS & Secret Hygiene
Resolve \`<<<<<<< / ======= / >>>>>>>\` markers in shared Page Objects and lockfiles, keep test reports/auth files out of Git via \`.gitignore\`, use Git LFS for visual baselines, and rotate immediately if a secret leaks.

### Practical Examples (4 SDET Hygiene Practices)
1. **Example 1 — Safely Aborting a Messy Merge (\`git merge --abort\`).**
2. **Example 2 — Complete SDET \`.gitignore\` Blocking Reports, Videos & \`.auth/\`.**
3. **Example 3 — Regenerating Clean \`package-lock.json\` After Lockfile Conflict.**
4. **Example 4 — Tracking Visual Regression PNGs with Git LFS.**`,
      codeSnippet: `# .gitignore essentials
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
      contentMd: `### Husky Pre-Commit Hooks, Git Worktrees & Impacted Spec Detection
Automate ESLint/Ruff/\`tsc\`/secret scanning before commit, check out two branches simultaneously with \`git worktree add\`, and run only impacted specs in CI via \`git diff --name-only\`.

### Practical Examples (4 Advanced Git Automation Workflows)
1. **Example 1 — Husky \`pre-commit\` Running \`npm run typecheck\` & Linter.**
2. **Example 2 — Running Regression on \`main\` Worktree While Coding on Feature Branch.**
3. **Example 3 — Detecting Changed Spec Files via \`git diff --name-only origin/main...HEAD\`.**
4. **Example 4 — Triggering Release Regression Only on \`v*\` Git Tags.**`,
      codeSnippet: `git worktree add ../nextgen-qe-main main
git diff --name-only origin/main...HEAD`,
    },
  ],
};
