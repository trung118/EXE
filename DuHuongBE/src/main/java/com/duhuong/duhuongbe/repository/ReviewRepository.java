package com.duhuong.duhuongbe.repository;

import com.duhuong.duhuongbe.entity.Review;
import com.duhuong.duhuongbe.entity.Product;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface ReviewRepository extends JpaRepository<Review, String> {
    List<Review> findByProductAndApprovedTrue(Product product);
}