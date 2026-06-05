PERFORMANCE_PROMPT = """
Review code performance.

Check:

1. Memory Usage
2. CPU Usage
3. DB Queries
4. API Calls
5. Caching

Return ONLY valid JSON.

{{
    "score": 85,
    "issues": [],
    "recommendations": []
}}

Code:

{code}
"""