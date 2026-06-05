from dataclasses import dataclass


@dataclass
class Issue:

    severity: str

    category: str

    file_name: str

    description: str