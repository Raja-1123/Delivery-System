from dataclasses import dataclass


@dataclass
class FileReview:

    file_name: str

    category: str

    score: int

    issues: list

    recommendations: list