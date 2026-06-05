class Chunker:

    @staticmethod
    def split(
        text,
        chunk_size=4000
    ):

        return [

            text[i:i + chunk_size]

            for i in range(
                0,
                len(text),
                chunk_size
            )

        ]