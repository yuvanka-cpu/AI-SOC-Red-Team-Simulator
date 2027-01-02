import os
import secrets

class Settings:
    PROJECT_NAME: str = "AI SOC vs Red Team Simulator"
    # No key in the code. Without one in the environment, each start makes a new key,
    # so everyone signs in again after a restart. An empty value counts as unset.
    SECRET_KEY: str = os.getenv("SECRET_KEY") or secrets.token_urlsafe(32)
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 60 * 24 # 24 hours
    DATABASE_URL: str = os.getenv("DATABASE_URL", "sqlite:///./simulator.db")

settings = Settings()
