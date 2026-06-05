import json
import re


class Helper:

    @staticmethod
    def safe_json_load(response):

        try:
            return json.loads(response)

        except Exception:

            return {
                "score": 0,
                "issues": [],
                "recommendations": []
            }

    @staticmethod
    def clean_response(text):

        text = text.replace(
            "```json",
            ""
        )

        text = text.replace(
            "```",
            ""
        )

        return text.strip()

    @staticmethod
    def extract_score(text):

        match = re.search(
            r'(\d+)',
            text
        )

        if match:
            return int(match.group(1))

        return 0

    @staticmethod
    def truncate(text, limit=3000):

        if len(text) <= limit:
            return text

        return text[:limit]