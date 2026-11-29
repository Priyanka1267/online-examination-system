
package com.example.question_service;
import org.springframework.core.env.Environment;
import org.springframework.web.bind.annotation.*;
import org.springframework.http.ResponseEntity;
import java.util.List;


@RestController
@RequestMapping("/api/questions")
public class QuestionController {

    private final QuestionRepository questionRepository;
    private final Environment environment;

    public QuestionController(QuestionRepository questionRepository, Environment environment) {
        this.questionRepository = questionRepository;
        this.environment = environment; 
    }
    
    @PostMapping
    public ResponseEntity<Question> addQuestion(@RequestBody Question question) {
        return ResponseEntity.ok(questionRepository.save(question));
    }

    @GetMapping
    public ResponseEntity<List<Question>> getAllQuestions() {
        return ResponseEntity.ok(questionRepository.findAll());
    }

    @GetMapping("/exam/{examId}")
    public ResponseEntity<List<Question>> getQuestionsByExam(
            @PathVariable String examId) {
        return ResponseEntity.ok(questionRepository.findByExamId(examId));
    }

    @GetMapping("/{id}")
    public ResponseEntity<Question> getQuestionById(@PathVariable String id) {
        return questionRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PutMapping("/{id}")
    public ResponseEntity<Question> updateQuestion(
            @PathVariable String id,
            @RequestBody Question updatedQuestion) {

        return questionRepository.findById(id)
                .map(existingQuestion -> {
                    existingQuestion.setQuestionText(updatedQuestion.getQuestionText());
                    existingQuestion.setOptionA(updatedQuestion.getOptionA());
                    existingQuestion.setOptionB(updatedQuestion.getOptionB());
                    existingQuestion.setOptionC(updatedQuestion.getOptionC());
                    existingQuestion.setOptionD(updatedQuestion.getOptionD());
                    existingQuestion.setCorrectAnswer(updatedQuestion.getCorrectAnswer());
                    existingQuestion.setExamId(updatedQuestion.getExamId());

                    return ResponseEntity.ok(
                            questionRepository.save(existingQuestion));
                })
                .orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteQuestion(@PathVariable String id) {
        if (!questionRepository.existsById(id)) {
            return ResponseEntity.notFound().build();
        }

        questionRepository.deleteById(id);
        return ResponseEntity.ok("Question deleted successfully");
    }
    @GetMapping("/instance")
public String getInstance() {
    return "Request handled by port: " +
            environment.getProperty("local.server.port");
}
}
