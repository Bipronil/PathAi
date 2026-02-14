package com.example.Ai.Learning.Roadmap.Gen.repository;

import com.example.Ai.Learning.Roadmap.Gen.model.Roadmap;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface RoadmapRepository extends JpaRepository<Roadmap, Long> {
    List<Roadmap> findByUserId(Long userId);
}
