from agents.base_agent import BaseAgent
from prompts.frontend_prompt import FRONTEND_PROMPT


class FrontendAgent(BaseAgent):

    def __init__(self, llm):
        super().__init__(llm)

    def review(self, files):

        if not files:
            return {
                "score": 0,
                "issues": [],
                "recommendations": []
            }

        code = "\n\n".join(
            file["content"]
            for file in files
        )

        prompt = FRONTEND_PROMPT.format(
            code=code[:50000]
        )

        return self.execute(prompt)