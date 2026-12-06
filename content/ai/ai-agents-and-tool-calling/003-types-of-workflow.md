---
id: q2x2t73wgc
title: "Types of workflow"
difficulty: EASY
companies: ["AI startups","Accenture","Cohere"]
asked: 55
---

1. Sequential /Linear Chaining:
   - The task is divided into multiple steps.
   - The output of one LLM call becomes the input to the next.
   - Use when: A task has a clear sequence of steps.

![](./images/image-12a7d33f.png)

2. Conditional Workflow:
   - A conditional workflow is a Workflow  that executes specific paths or actions based on specific rules or conditions

![](./images/image-e20ff9e6.png)

3. Parallelization:
   - Multiple tasks execute simultaneously, and their outputs are combined.
   - Use when: Tasks are independent and can run concurrently.

![](./images/image-fbb73f9d.png)

4. Orchestrator – Worker: 
   - An orchestrator breaks a complex task into subtasks, assigns them to workers and combines their results.
   - Use when: The subtasks cannot be fully predefined in advance.

![](./images/image-fe83385b.png)

5. Evaluator - Optimizer: 
   - One LLM generates an output, while another evaluates it.
   - The output is refined until it meets the required quality or stopping condition.
   - Use when: Quality improves through iterative feedback.
6. Agent Loop (Tool-Calling Loop):
   - The LLM repeatedly decides which action to take, calls a tool, observes the result, and decides what to do next.
   - Use when: The next action depends on the result of the previous action.
   - Unlike a fixed workflow, the agent loop can dynamically choose its next step.

<!-- -->

7. Human-in-the-Loop Workflow:
   - The workflow pauses until a person approves, rejects, or provides missing information.
