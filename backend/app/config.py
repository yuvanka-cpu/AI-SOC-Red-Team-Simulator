import os

class Settings:
    PROJECT_NAME: str = "AI SOC vs Red Team Simulator"
    SECRET_KEY: str = os.getenv("SECRET_KEY", "cyber-sec-super-secret-key-2026-mitre-attack")
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 60 * 24 # 24 hours
    DATABASE_URL: str = os.getenv("DATABASE_URL", "sqlite:///./simulator.db")

settings = Settings()
