from agents.base_agent import BaseAgent
from prompts.performance_prompt import PERFORMANCE_PROMPT


class PerformanceAgent(BaseAgent):

    def __init__(self, llm):
        super().__init__(llm)

    def review(self, files):

        code = "\n\n".join(
            file["content"]
            for file in files
        )

        prompt = PERFORMANCE_PROMPT.format(
            code=code[:50000]
        )

        return self.execute(prompt)