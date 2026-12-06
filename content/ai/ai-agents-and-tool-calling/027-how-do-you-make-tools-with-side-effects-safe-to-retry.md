---
id: qtx9qhv3rc
title: "How do you make tools with side effects safe to retry?"
difficulty: HARD
companies: ["Stripe","Uber","Amazon","Microsoft","Anthropic","OpenAI","Temporal","LangChain"]
asked: 56
---

- To make tools with side effects safe to retry, I use idempotency, duplicate detection and execution tracking.
- A side-effect tool changes something in the real world, such as sending an email, making a payment, booking an appointment or updating a database.
- The main problem is that if a tool times out, the agent may retry it even though the original operation actually succeeded. This can cause duplicate actions.
- **Use Idempotency Keys:** Generate a unique idempotency key for each logical operation. For example, when sending an email:

```python
{
  "tool": "send_email",
  "arguments": {
    "to": "user@example.com",
    "subject": "Interview Update",
    "idempotency_key": "email_12345"
  }
}
# If the same request is retried with the same key, the system returns the previous result instead of sending another email.
```

- **Track Execution Status:** Maintain an execution record in the database. Before executing a retry, check whether the operation has already completed.

| Operation ID | Status |
| --- | --- |
| email_12345 | Pending |
| email_12345 | Completed |

- **Implement Retry Policies**
  - Retry temporary network failures.
  - Use exponential backoff.
  - Respect rate limits and `Retry-After`.
  - Don't automatically retry permanent errors.
