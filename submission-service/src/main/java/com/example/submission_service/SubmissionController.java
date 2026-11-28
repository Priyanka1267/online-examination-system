package com.example.submission_service;

import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/submissions")
public class SubmissionController {

    private final SubmissionRepository submissionRepository;

    public SubmissionController(SubmissionRepository submissionRepository) {
        this.submissionRepository = submissionRepository;
    }

    @PostMapping
    public Submission submitExam(@RequestBody Submission submission) {
        submission.setStatus("SUBMITTED");
        return submissionRepository.save(submission);
    }

    @GetMapping
    public List<Submission> getAllSubmissions() {
        return submissionRepository.findAll();
    }

    @GetMapping("/student/{studentId}")
    public List<Submission> getByStudent(@PathVariable String studentId) {
        return submissionRepository.findByStudentId(studentId);
    }

    @GetMapping("/exam/{examId}")
    public List<Submission> getByExam(@PathVariable String examId) {
        return submissionRepository.findByExamId(examId);
    }
    @GetMapping("/{id}")
public Submission getSubmissionById(@PathVariable String id) {
    return submissionRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Submission not found"));
}
}