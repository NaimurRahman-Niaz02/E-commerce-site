# Agent Workspace Directory Usage Rule

The `.agents/` folder at the root of this repository is strictly designated for all non-application files and agent assets:

1. **Reports (`.agents/reports/`)**:
   All audit reports, project reports, architecture documents, feature reviews, and analysis markdown files must be placed here rather than in the repository root or project source folders.

2. **Scripts (`.agents/scripts/`)**:
   All helper, verification, benchmark, seed, migration, or temporary automation scripts must be created inside `.agents/scripts/` (never in project root or application directories).

3. **Rules & Instructions (`.agents/rules/`)**:
   Repository-specific agent rules, completion criteria, and guidelines live here.

4. **Task Artifacts & Scratchwork**:
   Any auxiliary artifacts, test outputs, or scratch data generated during agent workflows must reside within `.agents/`.
