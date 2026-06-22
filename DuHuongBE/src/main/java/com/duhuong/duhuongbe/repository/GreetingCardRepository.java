package com.duhuong.duhuongbe.repository;

import com.duhuong.duhuongbe.entity.GreetingCard;
import org.springframework.data.jpa.repository.JpaRepository;

public interface GreetingCardRepository extends JpaRepository<GreetingCard, String> {
}