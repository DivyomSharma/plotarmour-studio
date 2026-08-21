# PlotArmour Studio — Claude Code Project Memory

## What this is
PlotArmour Studio is the **content creation and publishing platform** for the PlotArmour brand. It is a Vite/Next.js application focused on visual storytelling, editorial content, and creative tools.

## Core Rules (always apply)
- **Ponytail (lazy senior dev)**: Check if what you need already exists. Use native platform features before writing custom code. Fewest files wins.
- **Design-first**: This is a creative/consumer-facing product. Visual quality, animation fidelity, and typography precision matter more here than in the operator tools (Veda/Verity).
- **Animation quality**: Transitions must feel intentional and premium — not decorative noise. Use spring physics, never linear. All durations under 400ms.
- **Font hierarchy**: Use display fonts (`Sora` or a serif) for editorial headlines. Use Inter or a geometric sans for body text. Never default browser fonts.

## Design System
- **Premium Consumer Aesthetic**: Light mode default. Clean white backgrounds, strong typographic hierarchy, minimal decorative elements.
- **Motion**: Spring-based micro-interactions everywhere. Use `improve-animations` skill to audit any new motion code.
- **Component approach**: Reuse and compose existing UI primitives from `components/ui/`. Never create one-off styled components when a primitive can be adapted.
- **Apple-inspired fluidity**: Interface should feel alive, not static. Reference the `apple-design` skill.

## Skills active in this project
- `D:\Code\myskills\emilkowalski-skills\skills\emil-design-eng` — Core design-to-code expertise
- `D:\Code\myskills\emilkowalski-skills\skills\animate` — Physics-based animation principles
- `D:\Code\myskills\emilkowalski-skills\skills\improve-animations` — Motion audit
- `D:\Code\myskills\emilkowalski-skills\skills\apple-design` — Natural, fluid interface feel
- `D:\Code\myskills\emilkowalski-skills\skills\prototype` — Building and switching between UI variants
- `D:\Code\myskills\emilkowalski-skills\skills\pick-ui-library` — UI library selection
- `D:\Code\myskills\ui-ux-pro-max` — Premium SaaS UI/UX patterns

## graphify

This project has a knowledge graph at graphify-out/ with god nodes, community structure, and cross-file relationships.

Rules:
- For codebase questions, first run `graphify query "<question>"` when graphify-out/graph.json exists. Use `graphify path "<A>" "<B>"` for relationships and `graphify explain "<concept>"` for focused concepts. These return a scoped subgraph, usually much smaller than GRAPH_REPORT.md or raw grep output.
- If graphify-out/wiki/index.md exists, use it for broad navigation instead of raw source browsing.
- Read graphify-out/GRAPH_REPORT.md only for broad architecture review or when query/path/explain do not surface enough context.
- After modifying code, run `graphify update .` to keep the graph current (AST-only, no API cost).
