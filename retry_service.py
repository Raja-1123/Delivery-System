import time


class RetryService:

    @staticmethod
    def execute(

        func,

        retries=3,

        delay=2
    ):

        for attempt in range(
            retries
        ):

            try:

                return func()

            except Exception:

                if attempt == (
                    retries - 1
                ):

                    raise

                time.sleep(delay)