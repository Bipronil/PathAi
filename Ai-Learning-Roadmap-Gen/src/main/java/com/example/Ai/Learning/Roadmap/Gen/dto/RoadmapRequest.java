package com.example.Ai.Learning.Roadmap.Gen.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class RoadmapRequest {
    private Long userId;
    private String goal;
    private String duration;
}
