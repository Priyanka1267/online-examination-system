
package com.example.evaluation_service;

import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

@Service
public class EvaluationService {

    
private final EvaluationRepository evaluationRepository;
private final RestTemplate restTemplate;

public EvaluationService(
        EvaluationRepository evaluationRepository,
        RestTemplate restTemplate) {
    this.evaluationRepository = evaluationRepository;
    this.restTemplate = restTemplate;
}


    public Evaluation evaluateSubmission(String submissionId, int marksPerQuestion) {

        SubmissionData submission = restTemplate.getForObject(
            "http://localhost:8084/api/submissions/" + submissionId,
            SubmissionData.class
        );

        QuestionData question = restTemplate.getForObject(
            "http://localhost:8083/api/questions/" + submission.getQuestionId(),
            QuestionData.class
        );

        int score = submission.getAnswer() != null &&
                    submission.getAnswer().trim().equalsIgnoreCase(
                        question.getCorrectAnswer().trim()
                    ) ? marksPerQuestion : 0;

        Evaluation evaluation = new Evaluation();
        evaluation.setSubmissionId(submissionId);
        evaluation.setStudentId(submission.getStudentId());
        evaluation.setExamId(submission.getExamId());
        evaluation.setScore(score);
        evaluation.setTotalMarks(marksPerQuestion);
        evaluation.setStatus("EVALUATED");

        return evaluationRepository.save(evaluation);
    }

    public static class SubmissionData {
        private String studentId;
        private String examId;
        private String questionId;
        private String answer;

        public String getStudentId() { return studentId; }
        public String getExamId() { return examId; }
        public String getQuestionId() { return questionId; }
        public String getAnswer() { return answer; }

        public void setStudentId(String studentId) { this.studentId = studentId; }
        public void setExamId(String examId) { this.examId = examId; }
        public void setQuestionId(String questionId) { this.questionId = questionId; }
        public void setAnswer(String answer) { this.answer = answer; }
    }

    public static class QuestionData {
        private String correctAnswer;

        public String getCorrectAnswer() { return correctAnswer; }
        public void setCorrectAnswer(String correctAnswer) {
            this.correctAnswer = correctAnswer;
        }
    }
}
