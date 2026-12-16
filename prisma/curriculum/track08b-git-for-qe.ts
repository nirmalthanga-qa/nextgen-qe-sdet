import type { SeedTrack } from "./types";

export const track08bGitForQe: SeedTrack = {
  slug: "git-for-quality-engineers",
  title: "Git Commands for Quality Engineers",
  description:
    "Master Git from scratch for daily SDET workflows: Working Tree → Staging → Commit, branching & Pull Requests, merge vs. rebase, resolving merge conflicts cleanly, stash/restore/reset/revert, git bisect for finding regression commits, and .gitignore for Playwright.",
  orderIndex: 8,
  isPublished: true,
  lessons: [
    {
      slug: "git-basics-clone-status-add-commit",
      title: "Git Foundations: Working Tree, Staging Area, Local Repo & Daily Commands",
      orderIndex: 1,
      isPublished: true,
      contentMd: `### Why Every Quality Engineer Must Master Git
Modern QE engineers don't store test scripts on Google Drive or zip folders — automated Playwright suites live **right alongside application code in Git**. Understanding Git's **3 local areas** prevents 90% of beginner mistakes.

\`\`\`mermaid
flowchart LR
  WT["1. Working Directory<br/>(Edited spec files)"] -->|"git add ."| ST["2. Staging Area (Index)<br/>(Ready for next snapshot)"]
  ST -->|"git commit -m '...'"| LR["3. Local Repository (.git)<br/>(Permanent commit history)"]
  LR -->|"git push origin branch"| GH["4. Remote Repository (GitHub)<br/>(Triggers CI/CD Quality Gate)"]
\`\`\`

---

### Essential Daily Git Commands (With Exact QA Examples)
| Command | What It Does | When You Use It |
| :--- | :--- | :--- |
| \`git clone <url>\` | Downloads a remote repo + full history | First day onboarding to a QA automation repo |
| \`git status\` | Shows modified, staged, and untracked files | Before every \`add\` and \`commit\` so secrets never slip in |
| \`git diff\` | Shows exact line-by-line unstaged changes | Reviewing locator edits before staging |
| \`git add <file>\` / \`git add .\` | Moves changes into Staging Area | Selecting which updated specs belong in this commit |
| \`git commit -m "test: ..."\` | Saves an immutable snapshot locally | After verifying tests pass locally |
| \`git log --oneline -n 10\` | Displays compact recent commit history | Checking who changed a helper or when a flake started |`,
      codeSnippet: `# Daily Git Workflow for a Playwright Spec Update
git status
git diff e2e/tests/ui/learner-journey.spec.ts
git add e2e/tests/ui/learner-journey.spec.ts
git commit -m "test(ui): verify Step 1 ISTQB roadmap rendering"
git log --oneline -n 5`,
    },
    {
      slug: "git-branching-merging-rebase-and-conflicts",
      title: "Branching Strategy, Pull Requests, Merge vs. Rebase & Conflict Resolution",
      orderIndex: 2,
      isPublished: true,
      contentMd: `### Never Commit Directly to \`main\`!
In real engineering teams, \`main\` is protected by **CI Quality Gates**. Every bug fix or new Playwright test gets its own short-lived feature branch:

\`\`\`mermaid
gitGraph
  commit id: "Initial app"
  branch test/playwright-login
  checkout test/playwright-login
  commit id: "Add LoginPage POM"
  commit id: "Add login RBAC spec"
  checkout main
  commit id: "Dev UI update"
  merge test/playwright-login id: "PR #42 Merged (CI Green)"
\`\`\`

---

### Merge vs. Rebase — Explained Simply
- **\`git merge main\`:** Combines \`main\` into your branch with a merge commit (preserves exact chronological history; safe on shared branches).
- **\`git pull --rebase origin main\`:** Temporarily lifts your local commits, pulls latest \`main\`, and replays your commits cleanly on top (creates a linear history with zero noisy merge commits — ideal before opening a Pull Request!).
- **Golden Rule:** **Never rebase a shared branch** that teammates already pulled!

---

### Resolving Merge Conflicts Without Panic
When two people edit the same lines of a file, Git pauses and inserts conflict markers:
- \`<<<<<<< HEAD\` → Your current branch's version
- \`=======\` → Divider
- \`>>>>>>> origin/main\` → Incoming branch's version

**4-Step Fix:** Open the file → keep the right code (and delete the \`<<<\`, \`===\`, \`>>>\` markers!) → run \`npm run typecheck\` / tests → \`git add <file>\` + \`git commit\` (or \`git rebase --continue\`).`,
      codeSnippet: `# Creating a clean feature branch, syncing with main, and pushing for PR
git checkout -b test/add-deepeval-checks
# ... write tests & commit ...
git fetch origin
git pull --rebase origin main
git push -u origin test/add-deepeval-checks`,
    },
    {
      slug: "git-undo-stash-reset-revert-and-cherry-pick",
      title: "Undoing Mistakes Safely: stash, restore, reset, revert & cherry-pick",
      orderIndex: 3,
      isPublished: true,
      contentMd: `### How to Recover From Any Git Mistake Safely
| Situation | Exact Command | Safe on Pushed History? |
| :--- | :--- | :--- |
| Temporarily shelve unfinished edits to switch branches | \`git stash push -m "wip"\` / \`git stash pop\` | Local only |
| Discard accidental edits in 1 working file | \`git restore <file>\` | Local only |
| Unstage a file added by mistake (\`git add .env\`) | \`git restore --staged <file>\` | Local only |
| Undo the last local commit (keep changes staged/unstaged) | \`git reset --soft HEAD~1\` | **NO** (local unpushed commits only!) |
| Safely undo a commit **already pushed to \`main\`** | \`git revert <commit-sha>\` | **YES** (creates a new inverse commit!) |
| Copy 1 hotfix commit from another branch | \`git cherry-pick <commit-sha>\` | **YES** |`,
      codeSnippet: `# Example: Stashing WIP, fixing a hotfix commit, and safely reverting a broken push
git stash push -m "wip: mobilewright test"
git checkout main
git revert abc1234 --no-edit
git push origin main
git checkout test/mobile-e2e && git stash pop`,
    },
    {
      slug: "git-bisect-blame-gitignore-and-sdet-hygiene",
      title: "SDET Git Superpowers: git bisect, git blame, .gitignore & Secret Hygiene",
      orderIndex: 4,
      isPublished: true,
      contentMd: `### 1. Finding Which Commit Broke a Test in Seconds (\`git bisect\`)
Suppose a Playwright test passed last Monday (\`a1b2c3d\`) and fails today (\`HEAD\`), with **64 commits in between**. Checking them one by one takes hours. **\`git bisect\` uses binary search** to pinpoint the exact guilty commit in **6 steps** (\`log2(64) = 6\`)!
- You can even automate it completely: \`git bisect run npx playwright test e2e/tests/ui/login.spec.ts\`!

### 2. Investigating When & Why a Locator Changed (\`git blame\`)
Run \`git blame src/components/AppHeader.tsx\` to see which commit and PR last modified a specific line — giving you instant context before fixing a test or filing a bug.

### 3. Essential \`.gitignore\` for Playwright & QE Projects
Never commit generated artifacts, credentials, or bloated binaries to Git:
- \`.env\`, \`.env.local\` (secrets, \`DATABASE_URL\`, \`API_KEY\`)
- \`node_modules/\`, \`.next/\`, \`dist/\`
- \`playwright-report/\`, \`test-results/\`, \`blob-report/\`, \`.auth/\` (auth \`storageState\` cookies!)`,
      codeSnippet: `# Automated binary search to find the exact commit that broke a test
git bisect start
git bisect bad HEAD
git bisect good a1b2c3d
git bisect run npm run typecheck
# Git prints the exact first bad commit SHA!
git bisect reset`,
      quiz: {
        title: "Git for Quality Engineers Quiz",
        questions: [
          {
            question:
              "A Playwright regression commit was already pushed to the shared `main` branch and broke CI. Which command safely undoes it without rewriting shared Git history?",
            options: [
              "`git reset --hard HEAD~1` + force push",
              "`git revert <commit-sha>`",
              "`git stash pop`",
              "`git rebase -i HEAD~3`",
            ],
            correctIndex: 1,
            explanation:
              "`git revert` creates a brand-new inverse commit on top of `main`, preserving shared history safely.",
          },
          {
            question:
              "You accidentally ran `git add .` and staged `.auth/admin.json` before committing. How do you unstage it without deleting the local file?",
            options: [
              "`git restore --staged .auth/admin.json`",
              "`git rm -f .auth/admin.json`",
              "`git reset --hard`",
              "`git checkout main`",
            ],
            correctIndex: 0,
            explanation:
              "`git restore --staged <file>` removes the file from the Staging Area while keeping your local working file intact.",
          },
          {
            question:
              "Which Git command uses binary search to automatically find the exact commit among 100 recent commits that introduced a test failure?",
            options: [
              "`git blame`",
              "`git cherry-pick`",
              "`git bisect`",
              "`git status`",
            ],
            correctIndex: 2,
            explanation:
              "`git bisect` performs binary search between a known good commit and a bad commit, cutting investigation from O(N) to O(log N).",
          },
        ],
      },
    },
  ],
};
