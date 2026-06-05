class HtmlGenerator:

    @staticmethod
    def generate(report):

        html = f"""

<html>

<head>

<title>
Code Review Report
</title>

</head>

<body>

<pre>

{report}

</pre>

</body>

</html>

"""

        return html