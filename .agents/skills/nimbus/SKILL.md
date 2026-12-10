---
name: nimbus
description: Use the Nimbus CLI for workspace-scoped projects, license status, templates, pod logs, secrets, managed services, builds, and deployments.
---

# Nimbus CLI

Use `nimbus` for Nimbus operations that the CLI supports. For the exact request `smoke-test`, run only `nimbus --version` and return its output. Otherwise use `nimbus --agent help [GROUP [COMMAND]]` to discover commands, scopes, and options without signing in. Put `--agent`, `--url SERVER`, and, when selecting a workspace, `--workspace UUID` before the command group. Use the same server and workspace for discovery, writes, and follow-up checks.

## Authentication

Check access with `auth status`. It reports the server, credential source, project-read access, and a workspace UUID when selected or known. Ask the user to import an API token from the intended workspace with `auth login`, or use `auth login --email EMAIL` to mint one. Users who sign in through GitHub can create a token under the workspace's **Access control** and import it. For multiple memberships, the user can run `auth workspaces --email EMAIL` and pass the chosen UUID with `--workspace`. Run password and token prompts in the user's own terminal. Match explicit selectors to the issuing workspace, including when using `NIMBUS_TOKEN`. Use the same selector with `auth logout` to remove a saved credential.

Select scopes for the task. Viewers can use template, project, version, and deployment reads. Developers can also read pod logs and PostgreSQL inventory, and create or update projects, build versions, and deploy. Workspace admins can grant workspace and project secret scopes, managed-service attachment, and PostgreSQL write scopes. `--read-only` includes pod logs for Developers and Admins. Keep credentials and secret values out of chat, arguments, and output.

## Discovery and status

Resolve project, version, and deployment UUIDs from CLI results. Ask the user to disambiguate when multiple results match. Commands below omit the `nimbus` prefix and global flags.

| Group | Read commands |
| --- | --- |
| `license` | `status --email EMAIL [--details]` (temporary session) |
| `templates` | `list`, `get NAME` |
| `projects` | `list`, `tags`, `stats`, `get ID`, `logs [PROJECT]`, `connections list PROJECT`, `status ID [--wait]` |
| `versions` | `list ID`, `ready ID`, `get ID TAG`, `wait ID TAG` |
| `deployments` | `list ID`, `get ID DEPLOYMENT_ID`, `active ID`, `wait ID DEPLOYMENT_ID`, `verify ID --version VERSION_UUID`, `track RECEIPT [--wait]` |
| `operations` | `status ID EVENT_UUID [--wait]` |
| `managed-services` | `list [--template TEMPLATE]`, `aiaas`, `inventory` (PostgreSQL), `get DATABASE_ID` (PostgreSQL) |

`ID` is the project UUID. `DEPLOYMENT_ID` is the deployment UUID. Version reads and waits take the tag. Creating a deployment takes the version UUID.

`projects logs`, `projects connections list`, `versions list`, and `deployments list` accept an exact project name when the credential has `projects:read`. Use the project UUID when already known or when the name matches more than one project.

Use `projects list --tags LIST --sort-by FIELD --sort-order asc|desc --page N` as needed. `projects tags` lists tags and `projects stats` counts projects by status in the workspace.

## Workspace licensing

Free allows one project and deployments to it. Active licenses set project and
managed-service limits. Expiration or revocation pauses deployments and rolling
updates while running apps stay online. When the CLI reports a `license_*`
code, relay its hint and use the same workspace to check entitlement or usage.
If a write exits 6, reconcile its outcome before retrying.

The user can run `license status --email EMAIL` in their terminal to read
their capabilities and effective limits. Workspace Admins can add `--details`
for usage, expiry, issued limits, and sync health, or check **Settings →
Workspace license** in the dashboard. Use the dashboard for license refresh.

## Runtime secrets

List secret names with `secrets list --global` or `secrets list --project PROJECT_UUID`.
Listing requires `secrets:read`. Use `secrets set NAME` to set or rotate a value and
`secrets delete NAME` to remove it. Changes require `secrets:write`, an explicit
`--global` or `--project PROJECT_UUID`, and `--yes` after approval of the server,
scope, and name. Have the user enter the value in their terminal at the hidden
prompt or redirect a trusted secret source using `--stdin`, which preserves
newlines. Keep values out of chat, command arguments, and tool output.

On workspace servers, `--global` writes a workspace secret. A project secret
takes priority over a workspace secret of the same name on the next deployment.
After deleting an override, the next deployment inherits the shared value if
present. Reconcile uncertain writes by listing names for the same project or
workspace. A listed name confirms presence only.

## Pod logs

Run `projects logs [PROJECT] [--search TEXT] [--limit N] [--tail-lines N]` for a snapshot of logs Kubernetes still retains for existing pods, newest first. Omit `PROJECT` to read across the token's workspace. Logs require a Developer or Admin token with `project-logs:read` and the Console feature on licensing-enabled servers. An exact name also needs `projects:read` for lookup. Use `required_scope` to diagnose token access and the `license_*` code to diagnose an entitlement denial.

`--search` matches a case-insensitive substring of the captured message (up to 256 characters). `--limit` defaults to 200 and accepts 1–1,000. `--tail-lines` defaults to 1,000 lines per container and accepts 1–5,000. Read `warnings` alongside `logs` and report unavailable sources even when the command succeeds. An empty snapshot is successful. The `message` field is the original captured text. `previous` and `truncated` describe the source instance and capture. For message-only text, run `projects logs` with `--raw` in the default output mode. Keep sensitive application log values out of the handoff.

## Writes and follow-up

When the user asks for an app or code change, use the Nimbus project's `repository_url` to identify the source checkout. Make and test the requested changes there, then use Git to publish the approved commit to the chosen branch. Use its full SHA to check the Nimbus version after the build. Keep Nimbus credentials out of Git commands.

Use `--yes` only after the user explicitly approves the write, server, workspace, and concrete inputs. If approval or inputs are incomplete, ask about the specific operation. Follow-up reads can run under the original request.

Prefix each command below with `nimbus --agent --url SERVER` and keep the same `--workspace UUID` selection when used.

- `projects create --name NAME --template TEMPLATE --yes` creates a public GitHub repository and deploys a publicly reachable app. Nimbus reserves the public hostname across workspaces. Save the project UUID, track provisioning with `projects status ID --wait`, and pass along the `repository_url` and `deployed_url` returned by `projects get ID`. Report pending or failed deletion if status shows it.
- `projects update ID [--description TEXT] [--status active|inactive] [--tags LIST] [--env-file FILE] --yes` changes the supplied fields. Use `--tags=` to clear the tags. Create can also take `--tags` and `--env-file`. The JSON file contains string values and replaces the entire environment map on update. Keep file values out of approval summaries and output. Consult the managed service catalog for variable names supplied by attachments. Re-read the project to verify visible fields.
- `versions create ID --tag TAG --branch BRANCH --yes` creates a GitHub tag and starts a version build. Follow it with `versions wait ID TAG`. Add `--expect-commit SHA` when the expected commit is known. Use `versions ready ID` or `versions get ID TAG` to resolve the successful build's version UUID before proposing a deployment.
- `deployments create ID --version VERSION_UUID --receipt RECEIPT --yes` starts a rolling deployment that can change live traffic. Choose a new receipt file in an existing directory kept for this run. The CLI saves the pre-submit history there. Resume with `deployments track RECEIPT`, including after a lost response. Use `deployments wait ID DEPLOYMENT_ID` when the deployment UUID is known. `deployments verify ID --version VERSION_UUID` checks the currently active version. Candidate matches are observations. Report whether Nimbus tied the active deployment to the requested rollout.

Build and rollout receipts include an event ID. Use `operations status ID EVENT_UUID` to inspect retained Nimbus processor records. Later or concurrent operations can overwrite these records. Use version and deployment records for resource checks. In the handoff, give the app and repository URLs when available, identify the version or deployment checked, and report an uncertain outcome when the evidence cannot link it to the receipt. When `deployments track` exits `6`, read its stdout for the saved receipt and any deployment candidates.

When project creation is rejected with a `hint` in the CLI error, relay the hint before retrying. An integration-settings hint calls for checking the workspace's GitHub and Docker settings in Nimbus.

If a write may have been accepted despite an error or timeout, stop writes and reconcile with the relevant project, version, or deployment reads. Report any remaining uncertainty. A subsequent write requires evidence that it is appropriate and fresh approval for the exact operation.

For session-only operations, direct the user to the intended workspace in the Nimbus dashboard. Project deletion and pipeline retry are in the project overview. GitHub collaborator changes are under **Project → Collaborators**. AIaaS credential management is under **Managed Services → AIaaS**. Use **Managed Services → Supabase** for registration or attachment to an existing project with this CLI workflow.

## Recover a deployment with missing PostgreSQL configuration

1. Identify the project and failed deployment. Use deployment history and retained event status or pod logs to distinguish a build failure from an app startup failure. Check the app's source or configuration contract for the variables it reads. A refused connection to localhost warrants checking whether the app fell back to its defaults.
2. Run `projects connections list PROJECT_UUID` with a Workspace Developer or Admin token granting `managed-connections:read`. It shows saved binding variables, engines, and service names. Use `secrets list --project PROJECT_UUID` with `secrets:read` if needed to check which project-secret names exist. A name confirms presence. Managed connections take precedence over project secrets, including any additional template-specific variables the binding supplies.
3. Report the database and application configuration as separate milestones. `managed-services get DATABASE_ID` shows connection metadata when exposed. If the app needs a login, first check for an existing suitable one. Provision a new login through an authorized PostgreSQL administrator with only the app's required grants. Database creation accepts an existing owner role. Keep live credentials in a trusted secret source or terminal input.
4. To attach or replace a managed binding on an existing app, a Workspace Admin uses **Managed Services → PostgreSQL → Connect → Add to a project** with that login. If the app uses a project secret and there is no overlapping managed binding, use an approved `secrets set VARIABLE --project PROJECT_UUID --yes` with hidden input or `--stdin` from a trusted source. Confirm the variable the app actually reads and verify connectivity with the application login from an authorized environment when available.
5. A saved configuration takes effect on a deployment. Use the dashboard's **Retry from failed step** for a retryable step that will reload the configuration. For a terminal rollout or a fresh attempt with the same built image, start an approved `deployments create` using its version UUID and a receipt. Verify the resulting Nimbus deployment by ID or receipt and separately verify app and database health.

## Attach managed services when creating a project

Run `managed-services list --template TEMPLATE` to find exact service names and each engine's `variables` for the selected template. Listing requires a workspace Admin token with `managed-services:attach`. Creating with attachments also requires `projects:create`. Include `projects:read` for project status and detail checks, and `templates:read` for template discovery.

Add one of `--postgres DATABASE [--postgres-user LOGIN]` or `--supabase NAME_OR_UUID` for `DATABASE_URL`. Supabase uses stored workspace credentials. Add `--redis INSTANCE` or `--aiaas` when needed. Use the same server, workspace, and template as the catalog read. Include the selected services and any PostgreSQL login override in the project creation approval.

Catalog entries show provider availability. Attachments for PostgreSQL, Redis,
and AIaaS also require the corresponding license allowance. External Supabase
uses the workspace's registered connection and ownership checks.

PostgreSQL defaults to the catalog's `username` when the database owner can log in. Use `--postgres-user LOGIN` for a group owner or a different application login. Have the user enter the password in their terminal at the hidden prompt or provide one line on redirected stdin from a trusted secret source. Keep the password out of chat, command arguments, and logs. Nimbus uses the ready Redis instance's saved credentials.

Use the catalog's `variables` for runtime wiring. Redis supplies `REDIS_URL`. PostgreSQL and Supabase supply `DATABASE_URL` and template-specific split variables. Nimbus supplies the values on the first deployment. Use `managed-services aiaas` to read provider availability and the credential source when exposed. AIaaS supplies `AIAAS_URL` and `AIAAS_API_TOKEN` for the server runtime. For browser or mobile testing, the user can create a short-lived AIaaS preview token in the project overview.

## Administer cluster PostgreSQL databases

Run `managed-services inventory` with `databases:read` to find database IDs.
Workspace Admins also see permissions, assignable owner roles, and connection
details and can grant database write scopes. Developers receive a reduced
inventory. A database-only token can authenticate with `projects_read: false`.

Use the numeric ID from the inventory with `managed-services get DATABASE_ID`
for password-free connection details when exposed. For a group owner, use an
application login with access.

- `managed-services create --name NAME --owner ROLE --yes` needs `databases:create` and an assignable owner from the inventory. Re-read the returned ID.
- `managed-services rename DATABASE_ID --name CURRENT --new-name NEW --yes` needs `databases:rename`. Use the exact current name from the inventory. Re-read the same ID and verify its new name.
- `managed-services delete DATABASE_ID --name CURRENT --yes` needs `databases:delete` and permanently deletes the database and its data. Use the exact current name from the inventory. Verify the ID is absent from a fresh inventory.

Include the server and workspace in approvals for these writes. Report protected
databases or active connection conflicts from Nimbus. After an ambiguous write
or exit code 6, run `managed-services inventory` in the same workspace to
reconcile before considering another write.

## Expo / React Native starter

Find the starter in the template catalog, then verify its details. Both reads were verified on `https://nimbus.plus`.

```sh
nimbus --agent --url https://nimbus.plus templates list
nimbus --agent --url https://nimbus.plus templates get mobile-app-template
```

The Create Project UI calls it **React Native / Expo**. The API type is `react-native`. Use `mobile-app-template` as the template ID for `projects create --template`. The starter requires no environment variables.

Nimbus provisions a public GitHub repository and a publicly reachable Expo web preview. Run the create command after the user explicitly approves that creation on the selected `SERVER` with the exact project name and template.

```sh
nimbus --agent --url SERVER projects create --name NAME --template mobile-app-template --yes
```

Save the returned project UUID. Use it as `ID` in follow-up reads in the same workspace.

```sh
nimbus --agent --url SERVER projects status ID --wait
nimbus --agent --url SERVER projects get ID
```

Open the web preview URL from Nimbus in a browser to verify it loads. Subsequent Nimbus version builds produce the Expo web export, and deployments of those versions update the preview. Follow the build and rollout checks above and open the deployed URL to verify the update.

For signed iOS and Android builds, use the generated repository's EAS Build profiles in `eas.json`. Link the repository to the Expo project, configure `ios.bundleIdentifier` and `android.package` in `app.json`, and set up signing credentials for both platforms. Verify successful signed builds for each platform in EAS and test the resulting builds through the distribution method for the chosen profile. [EAS Build setup](https://docs.expo.dev/build/setup/)

## OpenAPI starters

Use `templates get` on the selected server to confirm availability. The Go API
(`go-api-template`), fullstack (`fullstack-template`), and Python API
(`python-api-template`) starters bundle OpenAPI contracts. Inspect the generated
repository's contract and generation commands when changing its HTTP API.

The Python API starter's type is `python-api`. It requires PostgreSQL at startup.
Use `managed-services list --template python-api-template` to find a database,
then create the project with `--postgres DATABASE` or `--supabase NAME_OR_UUID`.
Follow the project creation and managed service approval and status steps above.
