TESTING_PROMPT = """
You are a Test Architect.

Review:

1. Unit Testing
2. Integration Testing
3. Mocking
4. Coverage
5. Test Readability

Return JSON:

{
  "score": 0-100,
  "issues": [],
  "recommendations": []
}

Code:

{code}
"""