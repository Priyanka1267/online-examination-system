
package com.example.evaluation_service;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.BeforeEach;
import org.springframework.web.client.RestTemplate;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

class EvaluationServiceTest {

    private EvaluationRepository repository;
    private RestTemplate restTemplate;
    private EvaluationService service;

    @BeforeEach
    void setUp() {
        repository = mock(EvaluationRepository.class);
        restTemplate = mock(RestTemplate.class);
        service = new EvaluationService(repository, restTemplate);
    }

    @Test
    void testCorrectAnswer() {

        EvaluationService.SubmissionData submission =
                new EvaluationService.SubmissionData();

        submission.setStudentId("STU001");
        submission.setExamId("EXAM001");
        submission.setQuestionId("Q001");
        submission.setAnswer("Java");

        EvaluationService.QuestionData question =
                new EvaluationService.QuestionData();

        question.setCorrectAnswer("Java");

        when(restTemplate.getForObject(
                "http://localhost:8084/api/submissions/SUB001",
                EvaluationService.SubmissionData.class))
                .thenReturn(submission);

        when(restTemplate.getForObject(
                "http://localhost:8083/api/questions/Q001",
                EvaluationService.QuestionData.class))
                .thenReturn(question);

        when(repository.save(any(Evaluation.class)))
                .thenAnswer(invocation -> invocation.getArgument(0));

        Evaluation result = service.evaluateSubmission("SUB001", 5);

        assertEquals(5, result.getScore());
        assertEquals("EVALUATED", result.getStatus());
    }

    @Test
    void testIncorrectAnswer() {

        EvaluationService.SubmissionData submission =
                new EvaluationService.SubmissionData();

        submission.setStudentId("STU001");
        submission.setExamId("EXAM001");
        submission.setQuestionId("Q001");
        submission.setAnswer("Python");

        EvaluationService.QuestionData question =
                new EvaluationService.QuestionData();

        question.setCorrectAnswer("Java");

        when(restTemplate.getForObject(
                "http://localhost:8084/api/submissions/SUB001",
                EvaluationService.SubmissionData.class))
                .thenReturn(submission);

        when(restTemplate.getForObject(
                "http://localhost:8083/api/questions/Q001",
                EvaluationService.QuestionData.class))
                .thenReturn(question);

        when(repository.save(any(Evaluation.class)))
                .thenAnswer(invocation -> invocation.getArgument(0));

        Evaluation result = service.evaluateSubmission("SUB001", 5);

        assertEquals(0, result.getScore());
        assertEquals("EVALUATED", result.getStatus());
    }
}
