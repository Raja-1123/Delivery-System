import os

class Config:

    # LLM
    DEFAULT_MODEL = "azure/genailab-maas-gpt-5-mini"

    DEFAULT_BASE_URL = "https://genailab.tcs.in"

    # File Processing
    MAX_FILE_SIZE_MB = 10

    CHUNK_SIZE = 4000

    MAX_CHUNKS_PER_FILE = 10

    # Scores

    SECURITY_WEIGHT = 20
    CODE_QUALITY_WEIGHT = 20
    PERFORMANCE_WEIGHT = 15
    MAINTAINABILITY_WEIGHT = 15
    ARCHITECTURE_WEIGHT = 10
    TESTING_WEIGHT = 10
    DOCUMENTATION_WEIGHT = 10

    # Supported Files

    SUPPORTED_EXTENSIONS = [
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
    ]