from concurrent.futures import (
    ThreadPoolExecutor,
    as_completed
)

from agents.security_agent import SecurityAgent
from agents.springboot_agent import SpringBootAgent
from agents.frontend_agent import FrontendAgent
from agents.api_agent import ApiAgent
from agents.database_agent import DatabaseAgent
from agents.dependency_agent import DependencyAgent
from agents.performance_agent import PerformanceAgent
from agents.architecture_agent import ArchitectureAgent

from services.report_service import ReportService
from services.logging_service import LoggingService

logger = LoggingService.get_logger()


class ReviewOrchestrator:

    def __init__(self, llm):

        self.security_agent = SecurityAgent(llm)

        self.springboot_agent = SpringBootAgent(llm)

        self.frontend_agent = FrontendAgent(llm)

        self.api_agent = ApiAgent(llm)

        self.database_agent = DatabaseAgent(llm)

        self.dependency_agent = DependencyAgent(llm)

        self.performance_agent = PerformanceAgent(llm)

        self.architecture_agent = ArchitectureAgent(llm)

    def run_review(
        self,
        backend_files,
        frontend_files,
        progress_callback=None
    ):

        results = {}

        all_files = (
            backend_files +
            frontend_files
        )

        if progress_callback:
            progress_callback(
                "Starting reviews..."
            )

        with ThreadPoolExecutor(
            max_workers=8
        ) as executor:

            futures = {

                executor.submit(
                    self.security_agent.review,
                    all_files
                ): "security",

                executor.submit(
                    self.springboot_agent.review,
                    backend_files
                ): "springboot",

                executor.submit(
                    self.frontend_agent.review,
                    frontend_files
                ): "frontend",

                executor.submit(
                    self.api_agent.review,
                    backend_files
                ): "api",

                executor.submit(
                    self.database_agent.review,
                    backend_files
                ): "database",

                executor.submit(
                    self.dependency_agent.review,
                    backend_files
                ): "dependency",

                executor.submit(
                    self.performance_agent.review,
                    all_files
                ): "performance",

                executor.submit(
                    self.architecture_agent.review,
                    all_files
                ): "architecture"
            }

            for future in as_completed(
                futures
            ):

                category = futures[
                    future
                ]

                try:

                    logger.info(
                        f"{category} completed"
                    )

                    results[
                        category
                    ] = future.result()

                    if progress_callback:
                        progress_callback(
                            f"{category} completed"
                        )

                except Exception as ex:

                    logger.error(
                        f"{category} failed: {str(ex)}"
                    )

                    results[
                        category
                    ] = {
                        "score": 0,
                        "issues": [
                            str(ex)
                        ]
                    }

        return ReportService.generate(
            results
        )