from fastapi import FastAPI
from pydantic import BaseModel

app = FastAPI(
    title="Online Examination System - Auth Service",
    description="Authentication microservice",
    version="1.0.0"
)


class LoginRequest(BaseModel):
    username: str
    password: str


class RegisterRequest(BaseModel):
    username: str
    email: str
    password: str


@app.get("/")
def home():
    return {
        "service": "Auth Service",
        "status": "running",
        "message": "Authentication Microservice is running"
    }


@app.get("/health")
def health():
    return {
        "service": "Auth Service",
        "status": "healthy"
    }


@app.post("/login")
def login(request: LoginRequest):
    return {
        "success": True,
        "message": "Login successful",
        "username": request.username,
        "service": "Auth Service"
    }


@app.post("/register")
def register(request: RegisterRequest):
    return {
        "success": True,
        "message": "User registered successfully",
        "username": request.username,
        "email": request.email,
        "service": "Auth Service"
    }


@app.post("/logout")
def logout():
    return {
        "success": True,
        "message": "Logout successful",
        "service": "Auth Service"
    }