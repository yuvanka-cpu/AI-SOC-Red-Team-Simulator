import os
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse
from .database import engine, Base
from .routers import auth, simulations, leaderboard

# Create database tables
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="AI SOC vs Red Team Simulator API",
    description="Educational Cybersecurity Simulation Platform API",
    version="1.0.0"
)

# Enable CORS for frontend integration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include API Routers
app.include_router(auth.router)
app.include_router(simulations.router)
app.include_router(leaderboard.router)

@app.get("/api/health")
def health_check():
    return {"status": "healthy"}

# Serve static web interface
static_dir = os.path.join(os.path.dirname(__file__), "static")
if os.path.exists(static_dir):
    app.mount("/static", StaticFiles(directory=static_dir), name="static")

@app.get("/")
def read_root():
    index_file = os.path.join(static_dir, "index.html")
    if os.path.exists(index_file):
        return FileResponse(index_file)
    return {
        "status": "online",
        "system": "AI SOC vs Red Team Simulator API",
        "version": "1.0.0",
        "docs_url": "/docs"
    }
