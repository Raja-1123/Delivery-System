class JsonValidator:

    REQUIRED_KEYS = [

        "score",
        "issues",
        "recommendations"
    ]

    @staticmethod
    def validate(data):

        for key in (
            JsonValidator
            .REQUIRED_KEYS
        ):

            if key not in data:

                return False

        return True