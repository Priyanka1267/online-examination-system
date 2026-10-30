from fastapi import FastAPI

app = FastAPI(title="Evaluation Service")

@app.get("/")
def root():
    return {
        "service": "Evaluation Service",
        "status": "running"
    }

@app.get("/health")
def health():
    return {
        "service": "evaluation-service",
        "status": "UP"
    }

@app.post("/evaluate")
def evaluate(data: dict):
    total = data.get("total", 0)
    correct = data.get("correct", 0)

    percentage = 0

    if total > 0:
        percentage = (correct / total) * 100

    return {
        "total": total,
        "correct": correct,
        "percentage": percentage,
        "status": "Evaluated"
    }