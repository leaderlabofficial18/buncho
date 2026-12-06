---
id: qq5wrpuufp
title: "How do you decide between a single agent and a multi-agent system?"
difficulty: MEDIUM
companies: ["Anthropic","Cognition AI"]
asked: 69
---

- The decision between a single-agent and multi-agent system depends on the complexity of the task
- I generally prefer starting with a single agent and moving to a multi-agent architecture only when the complexity justifies it.
- **Single-agent system**
  - A single-agent system uses one AI agent to understand the task, make decisions, call tools and generate the final response.
  - When to use it:
    - Tasks have a straightforward workflow.
    - The agent needs only a few tools.
    - Tasks have limited dependencies.
    - You want lower cost and latency.

![](./images/image-aaeec6de.png)

```python

from langchain_openai import ChatOpenAI
from langchain_core.tools import tool
from langgraph.prebuilt import create_react_agent

# Initialize LLM
llm = ChatOpenAI(model="gpt-4o-mini")

# Define tools
@tool
def search_jobs(role: str, location: str) -> str:
    """Search for jobs based on role and location."""
    return f"Found 5 {role} jobs in {location}"

@tool
def analyze_resume(resume: str) -> str:
    """Analyze resume and identify relevant skills."""
    return "Skills: Python, LangChain, RAG, FastAPI"

@tool
def recommend_jobs(jobs: str, skills: str) -> str:
    """Recommend jobs based on skills and job listings."""
    return "Recommended: AI Engineer Intern, GenAI Intern"

tools = [search_jobs, analyze_resume, recommend_jobs]

# Create single agent
agent = create_react_agent(
    model=llm,
    tools=tools
)

# Run agent
response = agent.invoke({
    "messages": [
        {
            "role": "user",
            "content": "Find AI internships in Noida based on my resume."
        }
    ]
})

print(response["messages"][-1].content)
```

- **Multi-agent system**
  - A multi-agent system uses multiple specialized agents that collaborate to complete a larger task.
  - Each agent has its own responsibility, instructions and potentially its own tools.
  - **When to use it:**
    - Tasks require different areas of expertise.
    - Multiple subtasks can run in parallel.
    - The workflow is too complex for one agent to manage.
  - An Orchestrator is a central component in a multi-agent system that manages and coordinates multiple specialized agents to complete a task.

![](./images/image-b763007d.png)

```python

from typing import TypedDict

from langchain_openai import ChatOpenAI
from langchain_core.messages import HumanMessage
from langgraph.graph import StateGraph, START, END

llm = ChatOpenAI(model="gpt-4o-mini")


# Shared state between agents
class AgentState(TypedDict):
    query: str
    jobs: str
    skills: str
    recommendations: str


# Research Agent
def research_agent(state: AgentState):
    response = llm.invoke(
        f"Find suitable AI internships for this request: {state['query']}"
    )

    return {"jobs": response.content}


# Resume Agent
def resume_agent(state: AgentState):
    response = llm.invoke(
        f"Analyze this resume and extract skills: {state['query']}"
    )

    return {"skills": response.content}


# Matching Agent
def matching_agent(state: AgentState):
    response = llm.invoke(
        f"""
        Match these jobs:
        {state['jobs']}

        With these skills:
        {state['skills']}

        Recommend the most suitable jobs.
        """
    )

    return {"recommendations": response.content}


# Build multi-agent graph
graph = StateGraph(AgentState)

graph.add_node("research", research_agent)
graph.add_node("resume", resume_agent)
graph.add_node("matching", matching_agent)

# Research and resume analysis run independently
graph.add_edge(START, "research")
graph.add_edge(START, "resume")

# Both results go to matching
graph.add_edge("research", "matching")
graph.add_edge("resume", "matching")

graph.add_edge("matching", END)

app = graph.compile()


# Execute workflow
result = app.invoke({
    "query": "Find AI internships in Noida. My resume: Python, RAG, LangChain, FastAPI.",
    "jobs": "",
    "skills": "",
    "recommendations": ""
})

print(result["recommendations"])
```
