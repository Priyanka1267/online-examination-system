package com.example.exam_service;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import java.util.List;

@Document(collection = "exams")
public class Exam {

    @Id
    private String id;
    private String title;
    private String description;
    private int duration;
    private List<String> questions;

    public Exam() {}

    public Exam(String title, String description, int duration, List<String> questions) {
        this.title = title;
        
        this.description = description;
        this.duration = duration;
        this.questions = questions;
    }

    public String getId() { return id; }
    public String getTitle() { return title; }
    public String getDescription() { return description; }
    public int getDuration() { return duration; }
    public List<String> getQuestions() { return questions; }

    public void setId(String id) { this.id = id; }
    public void setTitle(String title) { this.title = title; }
    public void setDescription(String description) { this.description = description; }
    public void setDuration(int duration) { this.duration = duration; }
    public void setQuestions(List<String> questions) { this.questions = questions; }
}