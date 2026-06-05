DEPENDENCY_PROMPT = """
Review project dependencies.

Check:

1. Vulnerabilities
2. Outdated Libraries
3. Version Conflicts
4. Deprecated Packages

Return ONLY valid JSON.

{{
    "score": 85,
    "issues": [],
    "recommendations": []
}}

Dependencies:

{dependencies}
"""