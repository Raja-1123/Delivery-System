from reportlab.platypus import (
    SimpleDocTemplate,
    Paragraph
)

from reportlab.lib.styles import (
    getSampleStyleSheet
)


class PdfGenerator:

    @staticmethod
    def generate(
        report,
        output_file
    ):

        pdf = SimpleDocTemplate(
            output_file
        )

        styles = (
            getSampleStyleSheet()
        )

        content = [

            Paragraph(
                report,
                styles["BodyText"]
            )

        ]

        pdf.build(content)