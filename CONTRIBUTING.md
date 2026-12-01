# Contributing

This catalogue is useful only as long as people can trust every row. Contributions are welcome, and the bar is high on purpose.

## Two ways to add a resource

### 1. Open an issue (easiest)

1. Open **[Submit a resource](../../issues/new?template=submit-resource.yml)** and fill in every field.
2. A maintainer triages it and comments `@claude process this submission`.
3. Claude verifies the claims against primary sources, applies the quality bar, and either opens a pull request that adds the entry or replies explaining which criteria it missed.
4. A maintainer reviews and merges the pull request. Nothing merges automatically.

`@claude` only responds to people with write access to the repository, so submissions from anyone else wait for a maintainer.

### 2. Open a pull request

1. Add one object to `data/resources.json`. The fields are defined in [`schema/resource.schema.json`](schema/resource.schema.json) and explained in [`CLAUDE.md`](CLAUDE.md#writing-an-entry).
2. Leave out `stars` and `link_status`; the script fills them in.
3. Run the build and commit everything it changes:

   ```bash
   python3 scripts/sync_and_build.py
   ```

4. Open a pull request saying what the resource is and why it clears the bar.

Never edit the tables between `<!-- AUTO-GENERATED:START -->` and `<!-- AUTO-GENERATED:END -->` by hand. They are overwritten.

## Quality bar

A resource is accepted only if all of these hold:

| Criterion | What we look for |
| --- | --- |
| **Solves a real bottleneck** | Removes a specific, recurring cost in a UI/UX workflow. You can name the task and what it replaces |
| **Actively maintained** | A release, commit or product update in the last 6 months, and a working install or signup path |
| **Not a thin wrapper** | Adds its own data, model, format, integration or interaction layer beyond a prompt over a general model |
| **Evidence of real use** | Adoption you can point to, not launch-day hype |
| **Not redundant** | Clearly better than or different from what is already listed for that job |
| **Verifiable** | Homepage, pricing and licence can all be confirmed from primary sources |

Not accepted: affiliate links, waitlist-only products, courses, agencies, abandoned repositories and clones.

## Writing `best_for` and `caveat`

These two fields are the reason the list exists.

- **`best_for`** names a task and a context. *"Compiling one token source into CSS, iOS and Android outputs in CI."*
- **`caveat`** names a real cost: lock-in, a pricing cliff, a quality limit, maintenance risk, a privacy concern.
- Write as a practitioner advising a colleague. No marketing vocabulary, no superlatives, no text copied from the product's site.
- If you are affiliated with the resource, say so in the issue or pull request. Affiliation is fine; hiding it is not.

## Reporting a problem with an entry

Dead link, wrong pricing, archived repository, or a caveat that is no longer true? Open an issue or a pull request that changes the entry. If a tool has shut down, set `status` to `deprecated` and explain in `caveat`; do not delete it.

## Maintainer setup: activating the automation

Do this once after pushing the repository to GitHub.

1. **Install the Claude GitHub App.** In a terminal inside the repository, run `claude` and then `/install-github-app`. It installs the app on the repository and offers to store the API key secret for you. (Manual alternative: install from <https://github.com/apps/claude>.)
2. **Add the API key secret** if the previous step did not: `gh secret set ANTHROPIC_API_KEY`, or *Settings → Secrets and variables → Actions → New repository secret*.
3. **Allow Actions to open pull requests:** *Settings → Actions → General → Workflow permissions* → select **Read and write permissions** and tick **Allow GitHub Actions to create and approve pull requests**.
4. **Create the labels** the workflows apply:

   ```bash
   gh label create automated --color BFD4F2
   gh label create metadata --color C5DEF5
   gh label create curation --color D4C5F9
   gh label create resource-submission --color FEF2C0
   ```

5. **Run each workflow once** to confirm:

   ```bash
   gh workflow run sync-metadata.yml
   gh workflow run claude-auto-curate.yml
   ```

No secret is needed for the weekly sync; it uses the built-in `GITHUB_TOKEN`.
