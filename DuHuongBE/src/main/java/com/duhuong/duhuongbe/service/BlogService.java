package com.duhuong.duhuongbe.service;

import com.duhuong.duhuongbe.dto.request.BlogRequest;
import com.duhuong.duhuongbe.dto.response.BlogPostResponse;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

public interface BlogService {
    Page<BlogPostResponse> getAllPublishedPosts(Pageable pageable);
    BlogPostResponse getPostBySlug(String slug);
    // Admin CRUD
    Page<BlogPostResponse> getAllPosts(Pageable pageable);
    BlogPostResponse createPost(BlogRequest request, String authorEmail);
    BlogPostResponse updatePost(String id, BlogRequest request);
    void deletePost(String id);
}