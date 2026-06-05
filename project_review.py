from dataclasses import dataclass


@dataclass
class ProjectReview:

    overall_score: int

    security_score: int

    springboot_score: int

    frontend_score: int

    architecture_score: int

    performance_score: int

    testing_score: int

    findings: list

    recommendations: list