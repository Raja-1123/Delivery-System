class ScoreCalculator:

    WEIGHTS = {

        "security": 20,

        "springboot": 20,

        "frontend": 15,

        "api": 10,

        "database": 10,

        "dependency": 10,

        "architecture": 10,

        "performance": 5
    }

    @staticmethod
    def calculate(scores):

        total_score = 0

        total_weight = 0

        for category, weight in (
            ScoreCalculator
            .WEIGHTS.items()
        ):

            total_score += (
                scores.get(
                    category,
                    0
                ) * weight
            )

            total_weight += weight

        return round(
            total_score / total_weight,
            2
        )