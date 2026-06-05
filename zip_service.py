import zipfile
import tempfile
import os

class ZipService:

    @staticmethod
    def extract_project(zip_file):

        temp_dir = tempfile.mkdtemp()

        with zipfile.ZipFile(
            zip_file,
            "r"
        ) as zip_ref:

            zip_ref.extractall(
                temp_dir
            )

        return temp_dir