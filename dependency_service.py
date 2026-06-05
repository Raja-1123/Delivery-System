import xml.etree.ElementTree as ET
import json


class DependencyService:

    @staticmethod
    def parse_pom(file_path):

        dependencies = []

        tree = ET.parse(
            file_path
        )

        root = tree.getroot()

        for dep in root.findall(
            ".//dependency"
        ):

            group = dep.find(
                "groupId"
            )

            artifact = dep.find(
                "artifactId"
            )

            if group is not None and artifact is not None:

                dependencies.append(
                    {
                        "group":
                        group.text,

                        "artifact":
                        artifact.text
                    }
                )

        return dependencies

    @staticmethod
    def parse_package_json(
        file_path
    ):

        with open(
            file_path,
            "r"
        ) as file:

            data = json.load(
                file
            )

        return data.get(
            "dependencies",
            {}
        )