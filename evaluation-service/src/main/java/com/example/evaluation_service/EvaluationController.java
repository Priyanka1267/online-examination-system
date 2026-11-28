
package com.example.evaluation_service;

import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/evaluations")
public class EvaluationController {

    private final EvaluationRepository evaluationRepository;
    private final EvaluationService evaluationService;

    public EvaluationController(
            EvaluationRepository evaluationRepository,
            EvaluationService evaluationService) {
        this.evaluationRepository = evaluationRepository;
        this.evaluationService = evaluationService;
    }

    @PostMapping
    public Evaluation saveEvaluation(@RequestBody Evaluation evaluation) {
        evaluation.setStatus("EVALUATED");
        return evaluationRepository.save(evaluation);
    }

    @PostMapping("/submission/{submissionId}")
    public Evaluation evaluateSubmission(
            @PathVariable String submissionId,
            @RequestParam(defaultValue = "1") int marksPerQuestion) {

        return evaluationService.evaluateSubmission(
                submissionId, marksPerQuestion);
    }

    @GetMapping
    public List<Evaluation> getAllEvaluations() {
        return evaluationRepository.findAll();
    }

    @GetMapping("/student/{studentId}")
    public List<Evaluation> getByStudent(@PathVariable String studentId) {
        return evaluationRepository.findByStudentId(studentId);
    }

    @GetMapping("/exam/{examId}")
    public List<Evaluation> getByExam(@PathVariable String examId) {
        return evaluationRepository.findByExamId(examId);
    }
}
