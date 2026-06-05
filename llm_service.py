from openai import OpenAI
import traceback

class LLMService:
    def __init__(self, api_key, base_url, model):
        # Configure Gemini via OpenAI-compatible client
        self.client = OpenAI(api_key=api_key, base_url=base_url)
        self.model = model

    def invoke(self, prompt):
        try:
            response = self.client.chat.completions.create(
                model=self.model,   # e.g. "gemini-2.5-flash"
                messages=[{"role": "user", "content": prompt}]
            )
            return response.choices[0].message.content
        except Exception as ex:
            print("\n========== LLM ERROR ==========")
            print(type(ex))
            print(str(ex))
            traceback.print_exc()
            print("================================\n")
            raise
