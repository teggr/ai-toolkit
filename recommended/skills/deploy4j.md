---
name: deploy4j
description: Reference skill for deploy4j installation, bootstrap configuration, secrets setup, and deployment workflows using CLI-first discovery with website fallback.
resource_type: skill
recommended: true
canonical_url: https://github.com/teggr/deploy4j/tree/main/skills/deploy4j
repository_url: https://github.com/teggr/deploy4j
source_owner: teggr
source_repo: deploy4j
source_branch: main
source_path: skills/deploy4j
install_path: skills/deploy4j
keywords: recommended, external, deployment
---

# deploy4j

A recommended external skill maintained in the [teggr/deploy4j](https://github.com/teggr/deploy4j) repository. It guides agents through [deploy4j](https://deploy4j.dev/) installation, project initialization, config/secrets setup, first-time `setup`, and repeatable `deploy` workflows, using CLI-first discovery with website docs as a fallback.

## Canonical reference

- Skill definition: <https://github.com/teggr/deploy4j/tree/main/skills/deploy4j>
- Source repository: <https://github.com/teggr/deploy4j>

## Install from the source project

Deploy4j publishes the skill at the root `skills/` location that `npx skills` discovers:

```bash
npx skills add teggr/deploy4j --skill deploy4j
```

## Install with ai-toolkit

```bash
jbang https://github.com/teggr/ai-toolkit/blob/main/AiToolkit.java install deploy4j
```

That installs the upstream files from `skills/deploy4j` into your target skill directory.
