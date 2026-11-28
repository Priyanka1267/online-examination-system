
package com.example.submission_service;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

@Document(collection = "submissions")
public class Submission {

    @Id
    private String id;
    private String studentId;
    private String examId;
    private String questionId;
    private String answer;
    private String status;

    public Submission() {}

    public String getId() { return id; }
    public String getStudentId() { return studentId; }
    public String getExamId() { return examId; }
    public String getQuestionId() { return questionId; }
    public String getAnswer() { return answer; }
    public String getStatus() { return status; }

    public void setId(String id) { this.id = id; }
    public void setStudentId(String studentId) { this.studentId = studentId; }
    public void setExamId(String examId) { this.examId = examId; }
    public void setQuestionId(String questionId) { this.questionId = questionId; }
    public void setAnswer(String answer) { this.answer = answer; }
    public void setStatus(String status) { this.status = status; }
}
