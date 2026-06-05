SECURITY_PROMPT = """
You are a Senior Security Engineer.

Review the code for:

1. SQL Injection
2. XSS
3. Hardcoded Secrets
4. Authentication
5. Authorization
6. Encryption

Return ONLY valid JSON.

{{
    "score": 85,
    "issues": [
        "Issue 1"
    ],
    "recommendations": [
        "Recommendation 1"
    ]
}}

Code:

{code}
"""