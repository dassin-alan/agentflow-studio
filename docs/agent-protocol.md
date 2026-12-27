# RunRecord v0.3

[Try this manual import](../examples/run-record.json) in a disposable workspace.
Accepting a valid import replaces the active run. Export your work first.

- [Run](../schemas/run-record.schema.json) references [agents](../schemas/agent.schema.json),
  [tasks](../schemas/task.schema.json), [steps](../schemas/workflow.schema.json) and
  [outputs](../schemas/output.schema.json). Resolve all references relative to this directory.
- Tasks own the dependency graph, status and text. A step references a unique task.
  Steps are rebuilt after validation. Circular, duplicate and dangling references are rejected.
- Each submitted output repeats its owner, status and exact text. The runtime checks those
  relationships and rejects a second result for the same task. Evidence is descriptive text.
  Neither a demo nor a pasted response is proof of external execution.
- Application v0.2.1 exported agentflow.runrecord.v0.2. Import accepts that format
  and earlier unversioned records, including snake_case task fields. Older results
  have no execution metadata and are treated as manual. Re-export writes v0.3.
  Unknown schema identifiers fail before replacing active work. In older records,
  the task editor can contain newer text than the submitted copy. Migration uses
  the edited task. In v0.3, edits to a result or owner clear stale evidence.
- An unreadable local record pauses autosave and shows a warning. Export work
  before deliberately replacing the saved record. Invalid file imports do not
  replace active tasks. An error entry can still be added to the activity log.
- Browser storage retains its existing key. Export before downgrading and keep a v0.2
  backup for older clients. No model is called.
