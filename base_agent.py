from utils.response_parser import (
    ResponseParser
)


class BaseAgent:

    def __init__(self, llm):

        self.llm = llm

    def execute(self, prompt):

        response = self.llm.invoke(
            prompt
        )

        return (
            ResponseParser.parse(
                response
            )
        )