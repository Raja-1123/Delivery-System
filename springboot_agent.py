from agents.base_agent import BaseAgent
from prompts.springboot_prompt import SPRINGBOOT_PROMPT


class SpringBootAgent(BaseAgent):

    def __init__(self, llm):
        super().__init__(llm)

    def review(self, files):

        java_files = [

            file["content"]

            for file in files

            if file["path"].endswith(
                ".java"
            )
        ]

        code = "\n\n".join(
            java_files
        )

        prompt = SPRINGBOOT_PROMPT.format(
            code=code[:50000]
        )

        return self.execute(prompt)