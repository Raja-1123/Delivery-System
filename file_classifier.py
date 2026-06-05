import os

class FileClassifier:

    @staticmethod
    def classify(path):

        ext = os.path.splitext(path)[1]

        if ext == ".java":
            return "springboot"

        if ext in [
            ".js",
            ".ts",
            ".tsx",
            ".jsx",
            ".css"
        ]:
            return "frontend"

        if ext == ".sql":
            return "database"

        if ext in [
            ".yaml",
            ".yml",
            ".properties"
        ]:
            return "config"

        return "other"