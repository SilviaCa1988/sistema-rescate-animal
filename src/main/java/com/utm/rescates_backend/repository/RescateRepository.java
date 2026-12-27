package com.utm.rescates_backend.repository;

import com.utm.rescates_backend.model.Rescate;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface RescateRepository extends JpaRepository<Rescate, Long> {
}