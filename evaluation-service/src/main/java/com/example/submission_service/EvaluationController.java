package com.example.evaluation_service;

import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/evaluations")
public class EvaluationController {

    private final EvaluationRepository evaluationRepository;

    public EvaluationController(EvaluationRepository evaluationRepository) {
        this.evaluationRepository = evaluationRepository;
    }

    @PostMapping
    public Evaluation saveEvaluation(@RequestBody Evaluation evaluation) {
        evaluation.setStatus("EVALUATED");
        return evaluationRepository.save(evaluation);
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