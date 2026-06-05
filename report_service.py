from services.score_calculator import (
    ScoreCalculator
)


class ReportService:

    @staticmethod
    def generate(results):

        print(
            "\n========== RESULTS =========="
        )

        print(results)

        print(
            "=============================\n"
        )

        scores = {

            key: value.get(
                "score",
                0
            )

            for key, value in (
                results.items()
            )
        }

        overall_score = (
            ScoreCalculator.calculate(
                scores
            )
        )

        report = f"""
# AI CODE REVIEW REPORT

## Overall Score

{overall_score}/100

## Security

{results.get("security")}

## Spring Boot

{results.get("springboot")}

## Frontend

{results.get("frontend")}

## API

{results.get("api")}

## Database

{results.get("database")}

## Dependency

{results.get("dependency")}

## Architecture

{results.get("architecture")}

## Performance

{results.get("performance")}
"""

        return report