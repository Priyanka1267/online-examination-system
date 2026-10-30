from fastapi import FastAPI
import httpx

app = FastAPI(title="Online Examination API Gateway")

AUTH_SERVICE = "http://localhost:8001"
EXAM_SERVICE = "http://localhost:8002"
QUESTION_SERVICE = "http://localhost:8003"
EVALUATION_SERVICE = "http://localhost:8004"
RESULT_SERVICE = "http://localhost:8005"


@app.get("/")
def root():
    return {
        "service": "API Gateway",
        "status": "running",
        "message": "Online Examination System API Gateway"
    }


@app.get("/health")
async def health():
    return {
        "gateway": "UP",
        "services": {
            "auth": "http://localhost:8001",
            "exam": "http://localhost:8002",
            "question": "http://localhost:8003",
            "evaluation": "http://localhost:8004",
            "result": "http://localhost:8005"
        }
    }


@app.post("/auth/login")
async def login(data: dict):
    async with httpx.AsyncClient() as client:
        response = await client.post(
            f"{AUTH_SERVICE}/login",
            json=data
        )
        return response.json()


@app.get("/exams")
async def get_exams():
    async with httpx.AsyncClient() as client:
        response = await client.get(
            f"{EXAM_SERVICE}/exams"
        )
        return response.json()


@app.get("/exams/{exam_id}")
async def get_exam(exam_id: str):
    async with httpx.AsyncClient() as client:
        response = await client.get(
            f"{EXAM_SERVICE}/exams/{exam_id}"
        )
        return response.json()


@app.get("/questions")
async def get_questions():
    async with httpx.AsyncClient() as client:
        response = await client.get(
            f"{QUESTION_SERVICE}/questions"
        )
        return response.json()


@app.get("/questions/exam/{exam_id}")
async def get_exam_questions(exam_id: str):
    async with httpx.AsyncClient() as client:
        response = await client.get(
            f"{QUESTION_SERVICE}/questions/exam/{exam_id}"
        )
        return response.json()


@app.post("/evaluation/evaluate")
async def evaluate(data: dict):
    async with httpx.AsyncClient() as client:
        response = await client.post(
            f"{EVALUATION_SERVICE}/evaluate",
            json=data
        )
        return response.json()


@app.get("/results")
async def get_results():
    async with httpx.AsyncClient() as client:
        response = await client.get(
            f"{RESULT_SERVICE}/results"
        )
        return response.json()


@app.get("/results/{result_id}")
async def get_result(result_id: int):
    async with httpx.AsyncClient() as client:
        response = await client.get(
            f"{RESULT_SERVICE}/results/{result_id}"
        )
        return response.json()


@app.get("/results/student/{student_id}")
async def get_student_results(student_id: str):
    async with httpx.AsyncClient() as client:
        response = await client.get(
            f"{RESULT_SERVICE}/results/student/{student_id}"
        )
        return response.json()