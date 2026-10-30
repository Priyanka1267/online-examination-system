package com.example.evaluation_service;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

@Document(collection = "evaluations")
public class Evaluation {

    @Id
    private String id;
    private String submissionId;
    private String studentId;
    private String examId;
    private int score;
    private int totalMarks;
    private String status;

    public Evaluation() {}

    public String getId() { return id; }
    public String getSubmissionId() { return submissionId; }
    public String getStudentId() { return studentId; }
    public String getExamId() { return examId; }
    public int getScore() { return score; }
    public int getTotalMarks() { return totalMarks; }
    public String getStatus() { return status; }

    public void setId(String id) { this.id = id; }
    public void setSubmissionId(String submissionId) { this.submissionId = submissionId; }
    public void setStudentId(String studentId) { this.studentId = studentId; }
    public void setExamId(String examId) { this.examId = examId; }
    public void setScore(int score) { this.score = score; }
    public void setTotalMarks(int totalMarks) { this.totalMarks = totalMarks; }
    public void setStatus(String status) { this.status = status; }
}