package com.example.submission_service;

import org.springframework.data.mongodb.repository.MongoRepository;
import java.util.List;

public interface SubmissionRepository extends MongoRepository<Submission, String> {
    List<Submission> findByStudentId(String studentId);
    List<Submission> findByExamId(String examId);
}