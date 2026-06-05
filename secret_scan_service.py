import re


class SecretScanService:

    PATTERNS = {

        "AWS_KEY":
        r"AKIA[0-9A-Z]{16}",

        "JWT_SECRET":
        r"jwt.*secret",

        "PASSWORD":
        r"password\\s*=\\s*.+"
    }

    @staticmethod
    def scan(content):

        findings = []

        for name, pattern in (
            SecretScanService
            .PATTERNS.items()
        ):

            if re.search(
                pattern,
                content,
                re.IGNORECASE
            ):

                findings.append(
                    name
                )

        return findings