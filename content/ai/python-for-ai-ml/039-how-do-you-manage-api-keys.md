---
id: qxn9uyu4ud
title: "How do you manage API keys?"
---

- To manage API keys safely in Python, store them in environment variables rather than hardcoding them inside your source code.
- During development, keep those keys in a **`.env`** file that is ignored by version control (like Git), and load them into your application using **`os.environ`** or the **`python-dotenv`** library.
- Immediately add `.env` to your `.gitignore` file so you never accidentally push secrets to GitHub or GitLab. Include a `.env.example` file with dummy values so teammates know which variables to set.
- Install `python-dotenv` (`pip install python-dotenv`) to read the `.env` file into your environment, then fetch the values using `os.getenv()` or `os.environ[]`.

```python
import os
from dotenv import load_dotenv
load_dotenv()  # Reads the .env file and adds values to os.environ

# Use os.environ[] if the app must crash immediately when a key is missing
api_key = os.environ["OPENAI_API_KEY"]

# Or use os.getenv() if you want a fallback or custom error check
optional_key = os.getenv("ANALYTICS_KEY", "default-value")
```
