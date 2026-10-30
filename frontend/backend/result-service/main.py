from fastapi import FastAPI

app = FastAPI(title="Result Service")

results = [
    {
        "id": 1,
        "studentId": "ST001",
        "examId": "dsa-2026",
        "score": 85,
        "total": 100,
        "status": "Pass"
    }
]

@app.get("/")
def root():
    return {
        "service": "Result Service",
        "status": "running"
    }

@app.get("/health")
def health():
    return {
        "service": "result-service",
        "status": "UP"
    }

@app.get("/results")
def get_results():
    return results

@app.get("/results/{result_id}")
def get_result(result_id: int):
    for result in results:
        if result["id"] == result_id:
            return result

    return {
        "message": "Result not found"
    }

@app.get("/results/student/{student_id}")
def get_student_results(student_id: str):
    return [
        r for r in results
        if r["studentId"] == student_id
    ]