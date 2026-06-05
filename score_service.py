import re

class ScoreService:

    @staticmethod
    def extract_score(text):

        match = re.search(
            r"score\\D+(\\d+)",
            text,
            re.IGNORECASE
        )

        if match:
            return int(match.group(1))

        return 50