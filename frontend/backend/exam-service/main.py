from fastapi import FastAPI
from pydantic import BaseModel
from typing import List

app = FastAPI(
    title="Online Examination System - Exam Service",
    description="Exam Management Microservice",
    version="1.0.0"
)


class Exam(BaseModel):
    id: str
    title: str
    subject: str
    duration: int
    total_marks: int


exams: List[Exam] = [
    Exam(
        id="DSA-2026",
        title="Data Structures and Algorithms",
        subject="DSA",
        duration=60,
        total_marks=100
    ),
    Exam(
        id="CN-2026",
        title="Computer Networks",
        subject="Computer Networks",
        duration=60,
        total_marks=100
    )
]


@app.get("/")
def home():
    return {
        "service": "Exam Service",
        "status": "running",
        "message": "Exam Management Microservice is running"
    }


@app.get("/health")
def health():
    return {
        "service": "Exam Service",
        "status": "healthy"
    }


@app.get("/exams")
def get_exams():
    return {
        "success": True,
        "count": len(exams),
        "exams": exams
    }


@app.get("/exams/{exam_id}")
def get_exam(exam_id: str):
    for exam in exams:
        if exam.id == exam_id:
            return {
                "success": True,
                "exam": exam
            }

    return {
        "success": False,
        "message": "Exam not found"
    }


@app.post("/exams")
def create_exam(exam: Exam):
    exams.append(exam)

    return {
        "success": True,
        "message": "Exam created successfully",
        "exam": exam
    }


@app.delete("/exams/{exam_id}")
def delete_exam(exam_id: str):
    for exam in exams:
        if exam.id == exam_id:
            exams.remove(exam)

            return {
                "success": True,
                "message": "Exam deleted successfully",
                "exam_id": exam_id
            }

    return {
        "success": False,
        "message": "Exam not found"
    }