package com.example.exam_service;

import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/exams")
public class ExamController {

    private final ExamRepository examRepository;

    public ExamController(ExamRepository examRepository) {
        this.examRepository = examRepository;
    }

    @PostMapping
    public Exam createExam(@RequestBody Exam exam) {
        return examRepository.save(exam);
    }

    @GetMapping
    public List<Exam> getAllExams() {
        return examRepository.findAll();
    }

    @GetMapping("/{id}")
    public Exam getExamById(@PathVariable String id) {
        return examRepository.findById(id).orElse(null);
    }

    @DeleteMapping("/{id}")
    public void deleteExam(@PathVariable String id) {
        examRepository.deleteById(id);
    }
}