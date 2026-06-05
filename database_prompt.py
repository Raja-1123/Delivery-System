DATABASE_PROMPT = """
Review SQL code.

Check:

1. Query Optimization
2. SQL Injection
3. Transactions
4. Index Usage
5. Scalability

Return ONLY valid JSON.

{{
    "score": 85,
    "issues": [],
    "recommendations": []
}}

SQL:

{code}
"""