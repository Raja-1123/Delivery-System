ARCHITECTURE_PROMPT = """
Review architecture.

Check:

1. Layering
2. Modularity
3. Separation of Concerns
4. Scalability
5. Maintainability

Return ONLY valid JSON.

{{
    "score": 85,
    "issues": [],
    "recommendations": []
}}

Code:

{code}
"""