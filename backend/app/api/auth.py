# auth related APIs

from fastapi import APIRouter

# init
router = APIRouter(prefix="/auth", tags=['Auth'])



@router.post("/login")
def login():
    """
    Login API
    """
    return {
        "message" : "login API is accessible."
    }

@router.post("/logout")
def logout():
    """
    Logout API
    """
    return {
        "message" : "Logout API is accessible."
    }