# main app handler

from fastapi import FastAPI
from fastapi.staticfiles import StaticFiles
from fastapi.middleware.cors import CORSMiddleware

# app inst
app = FastAPI(
    title="VidhiAI: A legal help chatbot"
)

origins = [
    "http://localhost:8000",
    "http://localhost:5173",
]


app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# router registration
from app.api import auth

app.include_router(auth.router)



# routes
@app.get("/api/v1/health")
def health_check():
    return {"status": "ok"}



# mount frontend files
app.mount(
    "/",
    StaticFiles(directory="app/static/dist", html=True),
    name="react"
)

# run app
if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="localhost", port=8000, reload=True)