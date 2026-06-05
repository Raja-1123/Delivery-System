import os


class FileService:

    SUPPORTED_EXTENSIONS = {
        ".java",
        ".js",
        ".jsx",
        ".ts",
        ".tsx",
        ".html",
        ".css",
        ".scss",
        ".sql",
        ".xml",
        ".yaml",
        ".yml",
        ".properties",
        ".json",
        ".md"
    }

    IGNORE_FOLDERS = {
        ".git",
        ".idea",
        ".vscode",
        "node_modules",
        "target",
        "build",
        "dist",
        "__pycache__"
    }

    @staticmethod
    def get_project_files(project_path):

        files = []

        for root, dirs, filenames in os.walk(project_path):

            dirs[:] = [
                d for d in dirs
                if d not in FileService.IGNORE_FOLDERS
            ]

            for filename in filenames:

                file_path = os.path.join(
                    root,
                    filename
                )

                extension = os.path.splitext(
                    filename
                )[1].lower()

                if extension in FileService.SUPPORTED_EXTENSIONS:

                    files.append(file_path)

        return files

    @staticmethod
    def read_file(file_path):

        try:

            with open(
                file_path,
                "r",
                encoding="utf-8",
                errors="ignore"
            ) as file:

                return file.read()

        except Exception as ex:

            print(
                f"Error reading {file_path}: {str(ex)}"
            )

            return ""

    @staticmethod
    def load_project(project_path):

        project_files = []

        files = FileService.get_project_files(
            project_path
        )

        for file_path in files:

            content = FileService.read_file(
                file_path
            )

            project_files.append(
                {
                    "path": file_path,
                    "content": content
                }
            )

        return project_files

    @staticmethod
    def get_java_files(files):

        return [

            file

            for file in files

            if file["path"].lower().endswith(
                ".java"
            )
        ]

    @staticmethod
    def get_frontend_files(files):

        frontend_extensions = {
            ".js",
            ".jsx",
            ".ts",
            ".tsx",
            ".html",
            ".css",
            ".scss"
        }

        return [

            file

            for file in files

            if os.path.splitext(
                file["path"]
            )[1].lower() in frontend_extensions
        ]

    @staticmethod
    def get_sql_files(files):

        return [

            file

            for file in files

            if file["path"].lower().endswith(
                ".sql"
            )
        ]

    @staticmethod
    def get_config_files(files):

        config_extensions = {
            ".yaml",
            ".yml",
            ".properties",
            ".json",
            ".xml"
        }

        return [

            file

            for file in files

            if os.path.splitext(
                file["path"]
            )[1].lower() in config_extensions
        ]

    @staticmethod
    def get_pom_files(files):

        return [

            file

            for file in files

            if file["path"].endswith(
                "pom.xml"
            )
        ]

    @staticmethod
    def get_package_json_files(files):

        return [

            file

            for file in files

            if file["path"].endswith(
                "package.json"
            )
        ]

    @staticmethod
    def chunk_content(
        content,
        chunk_size=4000
    ):

        if not content:

            return []

        return [

            content[i:i + chunk_size]

            for i in range(
                0,
                len(content),
                chunk_size
            )
        ]