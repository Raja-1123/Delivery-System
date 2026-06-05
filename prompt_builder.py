class PromptBuilder:

    @staticmethod
    def build(
        role,
        checklist,
        code
    ):

        checks = "\n".join(
            [
                f"- {item}"
                for item in checklist
            ]
        )

        return f"""
You are {role}.

Review code using:

{checks}

Return JSON:

{{
  "score":0,
  "issues":[],
  "recommendations":[]
}}

Code:

{code}
"""