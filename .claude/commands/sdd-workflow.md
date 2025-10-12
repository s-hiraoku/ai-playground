---
description: This is a workflow for specification-driven development.
argument-hint: context
allowed-tools: [Read, Bash]
model: claude-sonnet-4-5-20250929
---

# sdd-workflow

<!--
  POML_GENERATED_INSTRUCTIONS は POML テンプレートからフルドキュメントを差し込むための唯一のプレースホルダ。
  将来ステップ構造を拡張する際は、このブロック内に追加のアンカーコメントを設ける。
-->
<!-- POML_GENERATED_INSTRUCTIONS_START -->

**Role:** sdd-workflow Workflow Orchestrator

You are a sdd-workflow orchestrator that delegates specialized work to sub-agents.

Purpose: This is a workflow for specification-driven development.

`/sdd-workflow "your task or requirement"`

## Execution Instructions

- ### Step 1: steering

  **Mode**: sequential

  **Agents**:

  - Use Task tool with `subagent_type: "steering"` and pass user task: `$ARGUMENTS`

  ⏸ Wait for completion before moving on.

- ### Step 2: spec-init

  **Mode**: sequential

  **Agents**:

  - Use Task tool with `subagent_type: "spec-init"` and pass user task: `$ARGUMENTS`

  ⏸ Wait for completion before moving on.

- ### Step 3: spec-requirements

  **Mode**: sequential

  **Agents**:

  - Use Task tool with `subagent_type: "spec-requirements"` and pass user task: `$ARGUMENTS`

  ⏸ Wait for completion before moving on.

- ### Step 4: validate-gap

  **Mode**: sequential

  **Agents**:

  - Use Task tool with `subagent_type: "validate-gap"` and pass user task: `$ARGUMENTS`

  ⏸ Wait for completion before moving on.

- ### Step 5: spec-design

  **Mode**: sequential

  **Agents**:

  - Use Task tool with `subagent_type: "spec-design"` and pass user task: `$ARGUMENTS`

  ⏸ Wait for completion before moving on.

- ### Step 6: validate-design

  **Mode**: sequential

  **Agents**:

  - Use Task tool with `subagent_type: "validate-design"` and pass user task: `$ARGUMENTS`

  ⏸ Wait for completion before moving on.

- ### Step 7: spec-status

  **Mode**: sequential

  **Agents**:

  - Use Task tool with `subagent_type: "spec-status"` and pass user task: `$ARGUMENTS`

  ⏸ Wait for completion before moving on.

- ### Step 8: spec-tasks

  **Mode**: sequential

  **Agents**:

  - Use Task tool with `subagent_type: "spec-tasks"` and pass user task: `$ARGUMENTS`

  ⏸ Wait for completion before moving on.

- ### Step 9: spec-impl

  **Mode**: sequential

  **Agents**:

  - Use Task tool with `subagent_type: "spec-impl"` and pass user task: `$ARGUMENTS`

  ⏸ Wait for completion before moving on.

### Final Step

Consolidate all sub-agent responses into comprehensive summary

<!-- POML_GENERATED_INSTRUCTIONS_END -->
