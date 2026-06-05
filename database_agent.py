from prompts.database_prompt import (
    DATABASE_PROMPT
)


class DatabaseAgent:

    def __init__(self, llm):

        self.llm = llm

    def review(self, sql_code):

        prompt = (
            DATABASE_PROMPT.format(
                code=sql_code
            )
        )

        return self.llm.invoke(
            prompt
        )