from dataclasses import dataclass

@dataclass
class ReviewResult:

    category: str
    score: int
    findings: str
    suggestions: str