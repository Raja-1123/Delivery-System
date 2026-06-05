from openai import OpenAI

client = OpenAI(
    api_key="AQ.Ab8RN6Jr0j3SjcThv3oAt-PGesJdZOC_4InqAXrbUZsWBm2-rQ",
    base_url="https://generativelanguage.googleapis.com/v1beta/openai"
)

response = client.chat.completions.create(
    model="gemini-2.5-flash",
    messages=[
        {
            "role": "user",
            "content": "Say hello"
        }
    ]
)

print(response.choices[0].message.content)