package com.example.Ai.Learning.Roadmap.Gen.service;

import com.example.Ai.Learning.Roadmap.Gen.dto.RoadmapRequest;
import com.example.Ai.Learning.Roadmap.Gen.model.Roadmap;
import com.example.Ai.Learning.Roadmap.Gen.model.User;
import com.example.Ai.Learning.Roadmap.Gen.repository.RoadmapRepository;
import com.example.Ai.Learning.Roadmap.Gen.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class RoadmapService {
    @Autowired
    private RoadmapRepository roadmapRepository;

    @Autowired
    private AiService aiService;

    @Autowired
    private UserRepository userRepository;

    public Roadmap createRoadmap(RoadmapRequest request) {
        User user = userRepository.findById(request.getUserId())
                .orElseThrow(() -> new RuntimeException("User not found"));

        String aiResponse = aiService.generateRoadmap(request.getGoal(), request.getDuration());

        Roadmap roadmap = new Roadmap();
        roadmap.setUser(user);
        roadmap.setGoal(request.getGoal());
        roadmap.setDuration(request.getDuration());
        roadmap.setAiResponse(aiResponse);
        roadmap.setCreatedAt(LocalDateTime.now());

        return roadmapRepository.save(roadmap);
    }

    public List<Roadmap> getRoadmapsByUser(Long userId) {
        return roadmapRepository.findByUserId(userId);
    }
}
