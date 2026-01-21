# main app handler

from fastapi import FastAPI
from app.api import auth


# create app
app = FastAPI(
    title="Knowledge RAG application"
)


# router registration
app.include_router(auth.router)


# routes
@app.get("/api/v1/health")
def health_check():
    return {"status": "ok"}


# run app
if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="localhost", port=8000, reload=True)