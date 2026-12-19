from pydantic_settings import BaseSettings, SettingsConfigDict

class Settings(BaseSettings):
    app_name: str = "EstateAI"
    app_env: str = "development"
    debug: bool = True
    mongodb_url: str = "mongodb://localhost:27017"
    mongodb_database: str = "estateai"
    ollama_base_url: str = "http://localhost:11434"
    ollama_model: str = "llama3.2:3b"
    frontend_url: str = "http://localhost:5173"

    model_config = SettingsConfigDict(
        env_file="../../../.env",
        extra="ignore",
    )

settings = Settings()
