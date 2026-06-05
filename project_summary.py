from dataclasses import dataclass

@dataclass
class ProjectSummary:

    overall_score: int

    security_score: int
    performance_score: int
    architecture_score: int
    maintainability_score: int
    testing_score: int