# AgentFlow

**What happens to active work when an incompatible record is imported?** [Case study and design decisions](docs/engineering.md) · [Project origins](PROVENANCE.md) · [CI runs](https://github.com/dassin-alan/agentflow-studio/actions/workflows/ci.yml)

> **Open-source multi-agent orchestration workspace.**
> Turn multiple AI agents into a collaborative development team.

AgentFlow helps you coordinate multiple AI coding agents, automation agents, reviewers, and testers in a structured workflow. Instead of asking one model to do everything, AgentFlow decomposes complex tasks into subtasks and routes them to specialized agents — with a visual workspace so you can see what's happening.

> **v0.3.0 · Local protocol and dependency-aware runtime** — open `index.html` in your browser to run a persistent local agent workflow with DAG-based task dependencies, Ready / Waiting step states, dependency context prompts, and portable RunRecord JSON import/export. No backend, no database, no API keys, and no build step required. Backend and API integrations are planned for later milestones. See [ROADMAP.md](./ROADMAP.md).

## Live Demo

**[dassin-alan.github.io/agentflow-studio](https://dassin-alan.github.io/agentflow-studio/)**

---

## Design Principles

AgentFlow follows a few simple principles:

- **Human-in-the-loop first** — users can manually route, inspect, and edit every step.
- **Protocol over platform** — agents should be replaceable through a portable schema.
- **Local-first MVP** — the first version runs without backend services or API keys.
- **Review before delivery** — generated outputs pass through review and QA steps.
- **Extensible by design** — workflows, agents, and adapters are configurable.

---

## Preview

![AgentFlow Studio Preview](./docs/images/preview.png)

---

## What You Can Do Locally

Open `index.html` and you can:

- 🎯 **View the Agent Team** — 7 agents with roles, icons, and capabilities
- ✍️ **Enter a task goal** — type your request or load the 3D Earth example
- 🔀 **Decompose tasks** — expand your goal into a built-in workflow template (a frontend or generic preset chosen by keyword; model-driven planning arrives with the v0.4 API milestone)
- 📋 **Track the Task Board** — move subtasks through Planned, Active, Review, Done, Blocked, and Failed
- 🧭 **Run dependency-aware workflow steps** — unlock steps only when their dependencies are complete
- 📋 **Copy Agent Prompts** — generate structured prompts with dependency context for external tools
- 📝 **Fill in Agent Outputs** — paste results from your real AI tools manually
- 💾 **Restore local state** — refresh the page without losing the current run
- 📊 **Watch the Workflow Graph** — Mermaid diagram updates live
- 📜 **See the Collaboration Log** — every important action is timestamped and structured
- ✅ **Generate Final Output** — synthesize all results into Markdown
- 📋 **Copy / Export / Import** — save, validate, restore, and replay RunRecord JSON files
- **Switch interface language** — toggle English / Simplified Chinese while workflow data and RunRecords remain unchanged; the UI preference is stored locally

---

## Why AgentFlow?

Unlike single-agent workflows, AgentFlow treats AI tools as a **team**:

- **Commander Agent** — task planning, architecture design, and final decisions
- **Coder Agent** — core implementation, complex logic, refactoring
- **UI Designer Agent** — visual design, interaction, prototyping
- **Automation Agent** — scripts, command execution, workflow automation
- **Reviewer Agent** — architecture review, code quality, security, performance
- **Tester Agent** — test cases, bug reproduction, UX feedback, quality reports
- **Assistant Agent** — documentation, small fixes, routine tasks

Each agent has a defined role and a place in the workflow. In v0.3.0, you stay in control: AgentFlow prepares handoff prompts and records pasted outputs, but it does not call agent tools automatically.

---

## Architecture

```mermaid
flowchart TD
    A[User Request] --> B[Commander Agent]
    B --> C[Task Decomposition]
    C --> D[Coder Agent]
    C --> E[UI Designer Agent]
    C --> F[Automation Agent]
    D --> G[Reviewer Agent]
    E --> G
    F --> G
    G --> H[Tester Agent]
    H --> I[Final Output]
```

---

## Quick Start

```bash
git clone https://github.com/dassin-alan/agentflow-studio.git
cd agentflow-studio
open index.html        # macOS
# or
start index.html       # Windows
# or
xdg-open index.html    # Linux
```

That's it. No `npm install`, no `pip install`, no API keys. v0.3.0 is a self-contained dependency-aware local runtime.

> **Note:** v0.3.0 uses Tailwind CDN and Mermaid CDN for convenience. An internet connection is required for full styling and diagrams. The runtime state itself is local and stored in your browser.

---

## Project Structure (v0.3.0)

```text
agentflow-studio/
├── index.html                # Local runtime workspace ← START HERE
├── README.md
├── LICENSE
├── ROADMAP.md
├── CONTRIBUTING.md
├── CODE_OF_CONDUCT.md
├── SECURITY.md
├── .env.example
├── .gitignore
├── agents.yaml               # Agent role definitions
├── workflow.yaml             # Workflow step definitions
├── docs/                     # Documentation
│   ├── agent-protocol.md
│   ├── architecture.md
│   └── workflow.md
└── examples/                 # Example workflows
    └── 3d-earth-demo/
```

> Backend apps and packages are intentionally deferred to later milestones. v0.3.0 remains a single-file local runtime.

---

## Configuration

AgentFlow uses YAML configuration for agents and workflows:

### agents.yaml

```yaml
agents:
  - id: commander
    name: Commander
    role: Task Planner
    description: Analyzes requirements, decomposes tasks, makes final decisions.

  - id: coder
    name: Coder
    role: Code Engineer
    description: Core implementation, complex logic, refactoring.
```

### workflow.yaml

```yaml
name: frontend_project_workflow
steps:
  - id: analyze
    agent: commander
    action: analyze_requirements
  - id: implement
    agent: coder
    action: generate_code
  - id: review
    agent: reviewer
    action: review_code
  - id: test
    agent: tester
    action: run_quality_check
```

---

## Roadmap

| Version | Goal | Status |
|---------|------|--------|
| v0.1.0 | Static demo — agent list, task board, mock workflow | ✅ Complete |
| v0.2.0 | Local Runtime — localStorage, state machine, prompt handoff, run replay | ✅ Complete |
| v0.2.1 | Dependency-aware Local Runtime — DAG dependencies, Ready / Waiting states, dependency context prompts, RunRecord validation | ✅ Complete |
| v0.3.0 | Agent Protocol — standardized task input/output schema | 🟢 Active |
| v0.4.0 | API integration — backend storage and real model adapters | 📋 Planned |
| v0.5.0 | Review & test loop — automated code review and QA | 📋 Planned |
| v1.0.0 | Stable release — full visual workspace, plugin system | 📋 Planned |

See [ROADMAP.md](./ROADMAP.md) for details.

---

## Agent Protocol v0.3

Import the [one-task example](examples/run-record.json), inspect the result and export it again.
[Five JSON schemas](schemas/run-record.schema.json) define the exchange format. The
[import contract](docs/agent-protocol.md) explains legacy records and graph validation.

---

## Supported Agent Backends (Planned)

AgentFlow is provider-agnostic. Any model or tool that can accept JSON input and produce JSON output can be an agent:

- OpenAI-compatible API
- Anthropic (Claude) API
- DeepSeek API
- Gemini API
- Local LLM (Ollama, vLLM)
- Shell command agent
- Custom HTTP agent
- Manual agent (human-in-the-loop)

---

## Contributing

Contributions are welcome! See [CONTRIBUTING.md](./CONTRIBUTING.md) for guidelines.

For v0.1.0, the best ways to contribute are:
- Improving the static workspace UI
- Adding workflow examples
- Refining agent and workflow YAML configs
- Writing documentation

Good first issues are tagged with [`good first issue`](https://github.com/dassin-alan/agentflow-studio/labels/good%20first%20issue).

---

## License

[MIT](./LICENSE)

---

<p align="center">
  <b>AgentFlow</b> — Make AI agents work as a team.
</p>

## Local scheduling bridge

Export v0.3 tasks in topological order. Each agent ID names one required capability. Cycles, duplicate IDs and missing dependencies stop the export. Run state stays in the original record.

~~~sh
node bridge/export.cjs bridge/analysis.json
~~~

[AgentDeck integration](https://github.com/dassin-alan/agentdeck)
