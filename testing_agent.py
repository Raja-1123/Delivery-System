class TestingAgent:

    def review(self, code):

        prompt = f"""

Review testing quality.

Check:

1. Unit tests
2. Integration tests
3. Mocking
4. Coverage

Generate score.

{code}

"""

        return self.llm.invoke(
            prompt
        )