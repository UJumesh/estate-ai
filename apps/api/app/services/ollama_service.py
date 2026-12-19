
import requests

from app.core.config import settings


def generate_ai_response(prompt: str) -> str:
    url = f"{settings.ollama_base_url}/api/generate"

    payload = {
        "model": settings.ollama_model,
        "prompt": prompt,
        "stream": False,
    }

    try:
        response = requests.post(
            url,
            json=payload,
            timeout=120,
        )
        response.raise_for_status()

        result = response.json()
        return result.get("response", "").strip()

    except requests.RequestException as error:
        raise RuntimeError(
            f"AI service unavailable: {error}"
        ) from error
