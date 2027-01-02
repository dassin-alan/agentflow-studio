const fs = require('node:fs')
const key = s => typeof s === 'string' && /^[A-Za-z0-9_-]{1,48}$/.test(s)

// Convert the saved plan only. A recorded output never authorizes execution.
function plan(record) {
  if(record.schemaVersion!=='agentflow.runrecord.v0.3'||!Array.isArray(record.tasks)||!record.tasks.length)
    throw Error('Expected an AgentFlow v0.3 run record')
  const pending = new Map(), done = new Set(), tasks=[]
  for(const {id,agent,dependsOn} of record.tasks) {
    if(!key(id)||!key(agent)||pending.has(id)||!Array.isArray(dependsOn)||
       !dependsOn.every(key)||new Set(dependsOn).size!==dependsOn.length)throw Error('Invalid task')
    pending.set(id,{task_id:id,capabilities:[agent],dependencies:dependsOn,
      priority:0,approval_required:false,timeout_seconds:10,max_attempts:2})
  }
  while(pending.size) {
    const before=pending.size
    for(const [id,task] of pending)if(task.dependencies.every(d=>done.has(d))){
      tasks.push(task);done.add(id);pending.delete(id)
    }
    if(before===pending.size)throw Error('Cycle or unknown dependency')
  }
  return {schema_version:'1.0',workflow_id:'local',tasks}
}
if(require.main===module)console.log(JSON.stringify(plan(JSON.parse(fs.readFileSync(process.argv[2],'utf8'))),null,2))
module.exports={plan}
