---
id: qb3fcm4ace
title: "What security best practices apply to a FastAPI service?"
---

- Always use HTTPS, keep secrets in environment variables or a secrets manager (never in code or git), hash passwords, and use short-lived tokens with proper validation of signature, expiry and audience.
- Validate every input with Pydantic, use parameterized queries or an ORM to prevent SQL injection, return only fields you intend to expose, and restrict CORS to known origins.
- Add rate limiting, request size limits, security headers, dependency updates and vulnerability scanning, structured logging without secrets, and least-privilege credentials for databases and cloud services.
