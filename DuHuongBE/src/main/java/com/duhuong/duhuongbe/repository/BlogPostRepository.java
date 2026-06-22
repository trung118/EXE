package com.duhuong.duhuongbe.repository;

import com.duhuong.duhuongbe.entity.BlogPost;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import java.util.Optional;

public interface BlogPostRepository extends JpaRepository<BlogPost, String> {
    Page<BlogPost> findByPublishedTrue(Pageable pageable);
    Optional<BlogPost> findBySlugAndPublishedTrue(String slug);
}