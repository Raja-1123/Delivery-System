import os


class ProjectStructureService:

    REQUIRED_DIRS = [

        "controller",
        "service",
        "repository",
        "entity",
        "config"
    ]

    @staticmethod
    def analyze(project_path):

        findings = []

        discovered = []

        for root, dirs, files in os.walk(
            project_path
        ):

            for directory in dirs:

                discovered.append(
                    directory.lower()
                )

        for required in (
            ProjectStructureService
            .REQUIRED_DIRS
        ):

            if required not in discovered:

                findings.append(
                    f"Missing {required} layer"
                )

        return findings