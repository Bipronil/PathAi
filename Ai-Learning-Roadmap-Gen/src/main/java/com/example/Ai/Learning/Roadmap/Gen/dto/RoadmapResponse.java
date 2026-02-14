package com.example.Ai.Learning.Roadmap.Gen.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class RoadmapResponse {
    private Long roadmapId;
    private String goal;
    private String duration;
    private String aiResponse;
}
