from fastapi import FastAPI
from pydantic import BaseModel
from typing import List

app = FastAPI(
    title="Online Examination System - Question Service",
    description="Question Management Microservice",
    version="1.0.0"
)


class Question(BaseModel):
    id: int
    exam_id: str
    question: str
    option_a: str
    option_b: str
    option_c: str
    option_d: str
    correct_answer: str
    marks: int


questions: List[Question] = [
    Question(
        id=1,
        exam_id="DSA-2026",
        question="What is the time complexity of binary search?",
        option_a="O(n)",
        option_b="O(log n)",
        option_c="O(n²)",
        option_d="O(1)",
        correct_answer="B",
        marks=2
    ),
    Question(
        id=2,
        exam_id="DSA-2026",
        question="Which data structure follows LIFO?",
        option_a="Queue",
        option_b="Array",
        option_c="Stack",
        option_d="Linked List",
        correct_answer="C",
        marks=2
    )
]


@app.get("/")
def home():
    return {
        "service": "Question Service",
        "status": "running",
        "message": "Question Management Microservice is running"
    }


@app.get("/health")
def health():
    return {
        "service": "Question Service",
        "status": "healthy"
    }


@app.get("/questions")
def get_questions():
    return {
        "success": True,
        "count": len(questions),
        "questions": questions
    }


@app.get("/questions/{question_id}")
def get_question(question_id: int):
    for question in questions:
        if question.id == question_id:
            return {
                "success": True,
                "question": question
            }

    return {
        "success": False,
        "message": "Question not found"
    }


@app.get("/questions/exam/{exam_id}")
def get_questions_by_exam(exam_id: str):
    exam_questions = [
        question for question in questions
        if question.exam_id == exam_id
    ]

    return {
        "success": True,
        "exam_id": exam_id,
        "count": len(exam_questions),
        "questions": exam_questions
    }


@app.post("/questions")
def create_question(question: Question):
    questions.append(question)

    return {
        "success": True,
        "message": "Question created successfully",
        "question": question
    }


@app.delete("/questions/{question_id}")
def delete_question(question_id: int):
    for question in questions:
        if question.id == question_id:
            questions.remove(question)

            return {
                "success": True,
                "message": "Question deleted successfully",
                "question_id": question_id
            }

    return {
        "success": False,
        "message": "Question not found"
    }