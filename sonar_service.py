import requests


class SonarService:

    def __init__(
        self,
        sonar_url,
        token
    ):

        self.sonar_url = sonar_url

        self.token = token

    def get_project_metrics(
        self,
        project_key
    ):

        endpoint = (
            f"{self.sonar_url}"
            "/api/measures/component"
        )

        params = {
            "component": project_key,
            "metricKeys":
            "bugs,vulnerabilities,"
            "code_smells,"
            "coverage"
        }

        response = requests.get(
            endpoint,
            params=params,
            auth=(self.token, "")
        )

        return response.json()