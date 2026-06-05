from agents.base_agent import BaseAgent
from prompts.security_prompt import SECURITY_PROMPT


class SecurityAgent(BaseAgent):

    def __init__(self, llm):
        super().__init__(llm)

    def review(self, files):

        code = "\n\n".join(
            file["content"]
            for file in files
        )

        prompt = SECURITY_PROMPT.format(
            code=code[:50000]
        )

        return self.execute(prompt)