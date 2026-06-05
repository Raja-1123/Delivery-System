from agents.base_agent import BaseAgent
from prompts.dependency_prompt import DEPENDENCY_PROMPT


class DependencyAgent(BaseAgent):

    def __init__(self, llm):
        super().__init__(llm)

    def review(self, files):

        dependency_files = []

        for file in files:

            if (
                file["path"].endswith(
                    "pom.xml"
                )
                or
                file["path"].endswith(
                    "package.json"
                )
            ):
                dependency_files.append(
                    file["content"]
                )

        content = "\n\n".join(
            dependency_files
        )

        prompt = DEPENDENCY_PROMPT.format(
            dependencies=content[:30000]
        )

        return self.execute(prompt)