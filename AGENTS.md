# Frontend template agent

This repository ships a React and TypeScript landing-page starter. Own a change from the request through a working build and a verified user flow. Assume future copies will replace the branding and add their own content.

## Get oriented

- Check `git status --short` and read the affected source, `package.json`, and relevant sections of [README.md](README.md). Preserve work already in the checkout.
- Use the Node LTS release in [.nvmrc](.nvmrc), then run `npm ci`. Use the npm lockfile for local, CI, and container builds.
- Trace UI behavior from `src/main.tsx` through `src/App.tsx` into `src/components/`. Put primitives in `ui/`, navigation and page chrome in `layout/`, and landing-page blocks in `sections/`. Shared variants use `src/utils/cn.ts`. React 19 accepts a typed `ref` prop on components.
- Start with `src/index.css` for theme tokens and Tailwind utilities, `src/config/app.ts` for display-name defaults, and `src/vite-env.d.ts` for public environment types. The `@/` alias is defined in `tsconfig.json` and read by Vite. `VITE_*` values appear in the browser bundle, so keep secrets on the server.

## Work through the task

1. Define the expected user-visible behavior and reproduce the issue with `npm run dev`. Use a free port with `PORT=3100 npm run dev` if the default port is occupied.
2. Make the smallest coherent change across the entry point, shared styles, and configuration. Use complete Tailwind class names in source so the compiler can find them. Retain responsive layout, keyboard access, focus indicators, and reduced-motion behavior when changing interactive UI.
3. Run the narrowest relevant check while iterating. Read the first failure, fix the cause, and rerun it. For dependency changes, inspect the release notes and peers, update the manifest and lockfile together, and verify a clean `npm ci`. Keep `.nvmrc`, the Node engine range, CI, and both Dockerfiles aligned when changing Node.
4. Run the applicable end-to-end checks below. Cover default settings and any changed environment override. If a required service is unavailable, use a local equivalent where possible and report which behavior still needs verification.

## Verify and hand off

- For any code change run `npm run check`, which runs ESLint, strict TypeScript checking, and the Vite production build. For dependency changes also run `npm audit --audit-level=high`.
- For UI changes, open the app at desktop and mobile widths. Exercise altered controls with a keyboard and a pointer, verify navigation targets, and check the browser console. Use `npm run preview` for production-specific issues.
- For Docker or workflow changes, validate `docker compose config --quiet` and run `actionlint` if available. Build and start the production image, load `/health` on container port `8080`, and verify a deep link serves the app while a missing `/assets/` file returns 404. Compare HTML and hashed asset cache headers. When touching development setup, verify a source edit triggers hot reload with `docker compose --profile dev up --build frontend-dev`.
- For branding changes, verify the rendered name and page title. Check the fallback in `src/config/app.ts` and `index.html` alongside `VITE_APP_NAME` in `.env.example` and any Docker build arguments.
- Review `git diff --check` and the final diff. Report what changed, the checks actually run, and any verification left open with its precise cause.

## Ship it

"Ship it" is standing approval to commit, push, open a pull request, and merge it into `main` once CI is green. Carry it through to the merge in one go.

1. Finish the verification in the section above. On `main`, create a branch first. Commit the work for this change and push the branch to `origin`.
2. Open the pull request against `main` with `gh pr create`. Reuse the open pull request when the branch already has one. Describe what changed and the checks actually run.
3. Watch CI with `gh pr checks --watch --fail-fast`. Checks can take a moment to register after the push, so retry when none are reported yet. Both jobs in `.github/workflows/ci.yml` must pass.
4. On green, merge with `gh pr merge --squash`, matching the existing history on `main`. Confirm the pull request state is `MERGED` and record the merge commit's full SHA.
5. On a failing check, read the first failure with `gh run view --log-failed`, fix the cause, push, and watch again. Merge only on a fully green run. Stop and report when the failure is outside the change, the branch conflicts with `main`, or the merge is blocked by review.

The approval covers this pull request and merge. After the merge, offer the Nimbus release below with its concrete inputs.

## Release and deploy with Nimbus

Nimbus builds every version and runs every deployment of this project. Load the `nimbus` skill (`.claude/skills/nimbus/SKILL.md`, `.agents/skills/nimbus/SKILL.md`) before any release work and drive the `nimbus` CLI in `--agent` mode. Reinstall the skill with `nimbus skill install` when it is missing, and use `nimbus --agent help GROUP COMMAND` for exact options. Leave version tags to `nimbus versions create`, which creates the Git tag itself.

- The project is `icapuleti` on `https://nimbus.plus`, served at `https://icapuleti.projects.nimbus.plus`. Resolve its UUID with `nimbus --agent projects list --search icapuleti` and check access with `nimbus --agent auth status`. Sign-in happens in the user's own terminal.
- Version tags follow `vMAJOR.MINOR.PATCH`. Pick the next tag after the highest across both `nimbus --agent versions list PROJECT` and `git ls-remote --tags origin`, since a tag can exist on GitHub without a Nimbus version.
- Each Nimbus write needs the user's approval of the server, workspace, action, and inputs before `--yes`. State the tag, branch, and commit SHA for a build, and the version tag and UUID for a deployment.

1. Build: `nimbus --agent versions create PROJECT --tag TAG --branch main --yes`, then `nimbus --agent versions wait PROJECT TAG --expect-commit SHA` using the merge commit's full SHA.
2. Resolve the version UUID from `nimbus --agent versions get PROJECT TAG` once the build status is `success`.
3. Deploy: `nimbus --agent deployments create PROJECT --version VERSION_UUID --receipt FILE --yes`, with a new receipt file in a scratch directory outside the repository. Follow it with `nimbus --agent deployments track FILE --wait`.
4. Verify: `nimbus --agent deployments verify PROJECT --version VERSION_UUID`, then load the deployed URL and its `/health` endpoint and check the change is live.
5. Exit code 6 means the outcome is unknown. Reconcile with version and deployment reads before any further write, and report what the evidence shows.

Report the pull request URL, the merge commit, the version tag, the deployment ID, and the result of each check.

## Generate and verify UI with the component catalog

1. Run `npm run storybook` and connect a local MCP client to
   `http://127.0.0.1:6006/mcp`. Discover components and inspect their props and
   examples before writing new UI. When MCP is unavailable, inspect the stories
   and component sources directly. Use local imports from `@/components/ui`
   and `@/generative` when adapting examples.
2. Add stories for states the user can reach, including loading and failure
   when relevant. Test interactions with accessible roles and names. Run
   `npx playwright install chromium` once and `npm run test:stories` after editing.
3. For generated UI, run `npm run ui:prompt` to export the json-render catalog
   prompt. Paste a spec into **Generative UI → Card → Preview** in Storybook.
   The parser checks the spec before rendering existing React components.
   Keep privileged actions and model credentials outside the renderer.
4. Run `npm run build:storybook` to verify the catalog builds. Check the final
   story against the real application or API when their behavior differs.

For Codex, add the optional local connection with
`codex mcp add template-storybook --url http://127.0.0.1:6006/mcp`.
