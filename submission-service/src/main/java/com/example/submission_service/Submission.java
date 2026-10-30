package com.example.submission_service;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import java.util.Map;

@Document(collection = "submissions")
public class Submission {

    @Id
    private String id;
    private String studentId;
    private String examId;
    private Map<String, String> answers;
    private int score;
    private String status;

    public Submission() {}

    public String getId() { return id; }
    public String getStudentId() { return studentId; }
    public String getExamId() { return examId; }
    public Map<String, String> getAnswers() { return answers; }
    public int getScore() { return score; }
    public String getStatus() { return status; }

    public void setId(String id) { this.id = id; }
    public void setStudentId(String studentId) { this.studentId = studentId; }
    public void setExamId(String examId) { this.examId = examId; }
    public void setAnswers(Map<String, String> answers) { this.answers = answers; }
    public void setScore(int score) { this.score = score; }
    public void setStatus(String status) { this.status = status; }
}