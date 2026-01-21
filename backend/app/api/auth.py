# auth related APIs

from fastapi import APIRouter


# init
router = APIRouter(prefix="/auth", tags=['Auth'])



@router.get("/login")
def login():
    """
    Login API
    """
    return {
        "message" : "Auth API router is accessible."
    }