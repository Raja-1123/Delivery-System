import streamlit as st

from services.zip_service import ZipService
from services.file_service import FileService
from services.llm_service import LLMService

from orchestrator.review_orchestrator import (
    ReviewOrchestrator
)

st.set_page_config(
    page_title="AI Code Review Agent",
    layout="wide"
)

st.title("AI Code Review Agent")

api_key = st.sidebar.text_input(
    "API Key",
    type="password"
)

base_url = st.sidebar.text_input(
    "Base URL"
)

model = st.sidebar.text_input(
    "Model Name"
)

backend_zip = st.file_uploader(
    "Upload Backend ZIP",
    type=["zip"]
)

frontend_zip = st.file_uploader(
    "Upload Frontend ZIP",
    type=["zip"]
)

if st.button("Analyze"):

    if not backend_zip and not frontend_zip:

        st.error(
            "Upload at least one zip."
        )

    else:

        with st.spinner(
            "Analyzing..."
        ):

            backend_files = []
            frontend_files = []

            if backend_zip:

                backend_path = (
                    ZipService.extract_project(
                        backend_zip
                    )
                )

                backend_files = (
                    FileService.load_project(
                        backend_path
                    )
                )

            if frontend_zip:

                frontend_path = (
                    ZipService.extract_project(
                        frontend_zip
                    )
                )

                frontend_files = (
                    FileService.load_project(
                        frontend_path
                    )
                )

            llm = LLMService(
                api_key=api_key,
                base_url=base_url,
                model=model
            )

            orchestrator = (
                ReviewOrchestrator(
                    llm
                )
            )

            report = (
                orchestrator.run_review(
                    backend_files,
                    frontend_files
                )
            )

            st.markdown(report)