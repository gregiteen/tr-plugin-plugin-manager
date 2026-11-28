# PLUGIN_MANAGER_QUICKSTART — Architecture

> **Project Prefix**: `PLUGIN_MANAGER_QUICKSTART`
> **Kanban State**: 🏗️ In Progress
> **Author**: Codex
> **Date**: 2026-11-21
> **Based on audit**: PLUGIN_MANAGER_QUICKSTART_AUDIT.md (Complete, unborn main working tree)

---

## Ownership

The plugin manifest and installed CLI define the command surface. The owner README documents it. The observed output is rendered locally into one evidence asset, [Local CLI screenshot](quickstart.png).

## Boundaries

The installed Plugin Manager delegates common operations to Total Recall core. `available` covers bundled sources. Search and mesh or Store operations can contact other services. Installation, updates, publishing and sharing are separate state-changing actions.

The delivery changes documentation and evidence files. It leaves the plugin runtime, installed bundle, and generated wiki allocation under their existing owners.
