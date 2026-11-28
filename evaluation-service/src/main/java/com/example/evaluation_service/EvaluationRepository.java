package com.example.evaluation_service;

import org.springframework.data.mongodb.repository.MongoRepository;
import java.util.List;

public interface EvaluationRepository extends MongoRepository<Evaluation, String> {
    List<Evaluation> findByStudentId(String studentId);
    List<Evaluation> findByExamId(String examId);
}