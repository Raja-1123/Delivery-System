import os


class LanguageDetector:

    MAPPING = {

        ".java": "java",

        ".js": "javascript",

        ".jsx": "react",

        ".ts": "typescript",

        ".tsx": "react-ts",

        ".html": "html",

        ".css": "css",

        ".sql": "sql",

        ".yaml": "yaml",

        ".yml": "yaml",

        ".properties":
        "spring-properties"
    }

    @staticmethod
    def detect(file_path):

        extension = (
            os.path.splitext(
                file_path
            )[1]
        )

        return (
            LanguageDetector
            .MAPPING.get(
                extension,
                "unknown"
            )
        )