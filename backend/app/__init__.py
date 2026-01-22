# main app handler

from fastapi import FastAPI
from fastapi.staticfiles import StaticFiles
from fastapi.middleware.cors import CORSMiddleware



# init app
app = FastAPI(
    title="VidhiAI: A legal help chatbot"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# mount frontend files
app.mount(
    "/",
    StaticFiles(directory="app/static/dist", html=True),
    name="react"
)

# router registration
from app.api import auth

app.include_router(auth.router)



# routes
@app.get("/api/v1/health")
def health_check():
    return {"status": "ok"}


# run app
if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="localhost", port=8000, reload=True)