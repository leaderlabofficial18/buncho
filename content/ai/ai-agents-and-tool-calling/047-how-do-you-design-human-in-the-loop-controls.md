---
id: qjpggr8hqw
title: "How do you design human-in-the-loop controls?"
difficulty: HARD
asked: 58
---

- Human-in-the-loop (HITL) means involving a human in an agent's workflow when a decision or action needs human review, approval or correction.
- Identify where human approval is needed: Not every action needs human approval. I usually divide actions into three categories:

| Action type | Example | Human approval |
| --- | --- | --- |
| Low risk | Searching jobs, summarizing documents | Not required |
| Medium risk | Updating a resume, modifying records | Optional |
| High risk | Sending emails, making payments, deleting data | Required |

- **Add approval checkpoints:** Before performing a sensitive action, pause the agent and ask for human approval. For example, in a job-search agent:
  - Agent finds relevant job openings.
  - Agent analyzes the resume.
  - Agent prepares a customized application.
  - Agent pauses and shows the application to the user.
  - User approves or rejects it.
  - Agent proceeds based on the decision.
- **Support approval, rejection, and modification:** A good HITL system should allow humans to:
  - **Approve:** Continue execution.
  - **Reject:** Stop the proposed action.
  - **Modify:** Correct the agent's output before continuing.

**Implement it using LangGraph:** LangGraph provides `interrupt()` to pause execution and wait for human input.

```python
from langgraph.types import interrupt, Command

def approval_node(state):
    decision = interrupt({
        "message": "Approve sending this email?",
        "email": state["draft_email"]
    })

    return {"approved": decision}

# Resume after human approval
app.invoke(
    Command(resume=True),
    config=config
)
```

- **Add security and reliability controls**
  - Add timeouts and escalation for pending approvals.
  - Record who approved or rejected an action.
  - Revalidate important data before executing an approved action.
  - Show the exact action and its consequences before approval.
