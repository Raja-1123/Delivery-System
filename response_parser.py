import json
import re


class ResponseParser:

    @staticmethod
    def parse(response):

        try:

            response = str(response)

            print("\n===== RAW RESPONSE =====")
            print(response)
            print("========================\n")

            match = re.search(
                r"\{.*\}",
                response,
                re.DOTALL
            )

            if not match:

                return {
                    "score": 0,
                    "issues": [
                        "JSON not found"
                    ],
                    "recommendations": []
                }

            json_text = match.group()

            data = json.loads(
                json_text
            )

            return {
                "score": int(
                    data.get(
                        "score",
                        0
                    )
                ),
                "issues": data.get(
                    "issues",
                    []
                ),
                "recommendations": data.get(
                    "recommendations",
                    []
                )
            }

        except Exception as ex:

            print(
                f"PARSER ERROR: {str(ex)}"
            )

            return {
                "score": 0,
                "issues": [
                    str(ex)
                ],
                "recommendations": []
            }