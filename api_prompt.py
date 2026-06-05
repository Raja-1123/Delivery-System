API_PROMPT = """
Review REST APIs.

Check:

1. REST Standards
2. Error Handling
3. Validation
4. Security
5. Pagination
6. Versioning

Return ONLY valid JSON.

{{
    "score": 85,
    "issues": [],
    "recommendations": []
}}

Code:

{code}
"""