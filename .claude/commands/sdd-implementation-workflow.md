---
description: Please implement based on the documents located in .kiro.
argument-hint: context
allowed-tools: [Read, Bash]
model: claude-sonnet-4-5-20250929
---

# sdd-implementation-workflow

<!--
  POML_GENERATED_INSTRUCTIONS は POML テンプレートからフルドキュメントを差し込むための唯一のプレースホルダ。
  将来ステップ構造を拡張する際は、このブロック内に追加のアンカーコメントを設ける。
-->
<!-- POML_GENERATED_INSTRUCTIONS_START -->

**Role:** sdd-implementation-workflow Workflow Orchestrator

You are a sdd-implementation-workflow orchestrator that delegates specialized work to sub-agents.

Purpose: Please implement based on the documents located in .kiro.

`/sdd-implementation-workflow "your task or requirement"`

## Execution Instructions

- ### Step 1: implementation

  **Mode**: parallel

  **Purpose**: This task involves selecting and implementing the appropriate agent based on the specific requirements. We maximize the capabilities of the designated agent to deliver high-quality implementation that precisely follows the user's instructions.

  **Agents**:

  - Use Task tool with `subagent_type: "serena-mcp-implementer"` and pass user task: `$ARGUMENTS`

  - Use Task tool with `subagent_type: "similarity-ts-coder"` and pass user task: `$ARGUMENTS`

  - Use Task tool with `subagent_type: "tdd-implementation"` and pass user task: `$ARGUMENTS`

  ⚡ Execute these agents in parallel and gather all responses before moving on.

### Final Step

Consolidate all sub-agent responses into comprehensive summary

<!-- POML_GENERATED_INSTRUCTIONS_END -->
