FRONTEND_PROMPT = """
You are a Senior Frontend Architect.

Review:

1. Code Quality
2. React Best Practices
3. Angular Best Practices
4. Accessibility
5. Performance
6. Security

Return ONLY valid JSON.

{{
    "score": 85,
    "issues": [],
    "recommendations": []
}}

Code:

{code}
"""