from agents.base_agent import BaseAgent
from prompts.api_prompt import API_PROMPT


class ApiAgent(BaseAgent):

    def __init__(self, llm):
        super().__init__(llm)

    def review(self, files):

        code = "\n\n".join(
            file["content"]
            for file in files
        )

        prompt = API_PROMPT.format(
            code=code[:50000]
        )

        return self.execute(prompt)