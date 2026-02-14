package com.example.Ai.Learning.Roadmap.Gen.repository;

import com.example.Ai.Learning.Roadmap.Gen.model.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface UserRepository extends JpaRepository<User,Long> {
    Optional<User> findByEmail(String email);


}
