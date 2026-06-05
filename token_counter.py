import tiktoken


class TokenCounter:

    @staticmethod
    def count_tokens(
        text,
        model="gpt-4"
    ):

        encoding = (
            tiktoken.encoding_for_model(
                model
            )
        )

        return len(
            encoding.encode(text)
        )