package com.example.Ai.Learning.Roadmap.Gen.controller;

import com.example.Ai.Learning.Roadmap.Gen.dto.RoadmapRequest;
import com.example.Ai.Learning.Roadmap.Gen.dto.RoadmapResponse;
import com.example.Ai.Learning.Roadmap.Gen.model.Roadmap;
import com.example.Ai.Learning.Roadmap.Gen.service.RoadmapService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.stream.Collectors;

@CrossOrigin
@RestController
@RequestMapping("/roadmap")
public class RoadmapController {
    @Autowired
    private RoadmapService roadmapService;

    @PostMapping("/generate")
    public RoadmapResponse generateRoadmap(@RequestBody RoadmapRequest request) {
        Roadmap roadmap = roadmapService.createRoadmap(request);
        return new RoadmapResponse(
                roadmap.getId(),
                roadmap.getGoal(),
                roadmap.getDuration(),
                roadmap.getAiResponse()
        );
    }

    @GetMapping("/user/{userId}")
    public List<RoadmapResponse> getUserRoadmaps(@PathVariable Long userId) {
        return roadmapService.getRoadmapsByUser(userId)
                .stream()
                .map(r -> new RoadmapResponse(r.getId(), r.getGoal(), r.getDuration(), r.getAiResponse()))
                .collect(Collectors.toList());
    }
}
