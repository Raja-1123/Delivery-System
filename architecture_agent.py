from agents.base_agent import BaseAgent
from prompts.architecture_prompt import ARCHITECTURE_PROMPT


class ArchitectureAgent(BaseAgent):

    def __init__(self, llm):
        super().__init__(llm)

    def review(self, files):

        code = "\n\n".join(
            file["content"]
            for file in files
        )

        prompt = ARCHITECTURE_PROMPT.format(
            code=code[:50000]
        )

        return self.execute(prompt)