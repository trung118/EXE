package com.duhuong.duhuongbe.controller;

import com.duhuong.duhuongbe.dto.request.BlogRequest;
import com.duhuong.duhuongbe.dto.response.BlogPostResponse;
import com.duhuong.duhuongbe.dto.response.ApiResponse;
import com.duhuong.duhuongbe.service.BlogService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/blogs")
@RequiredArgsConstructor
public class BlogController {
    private final BlogService blogService;
    
    @GetMapping
    public ResponseEntity<ApiResponse> getAllPosts(Pageable pageable) {
        Page<BlogPostResponse> posts = blogService.getAllPublishedPosts(pageable);
        return ResponseEntity.ok(ApiResponse.builder()
            .success(true)
            .data(posts)
            .build());
    }
    
    @GetMapping("/{slug}")
    public ResponseEntity<ApiResponse> getPostBySlug(@PathVariable String slug) {
        BlogPostResponse post = blogService.getPostBySlug(slug);
        return ResponseEntity.ok(ApiResponse.builder()
            .success(true)
            .data(post)
            .build());
    }

    // ── Admin CRUD ────────────────────────────────────────────────────────────

    @GetMapping("/admin/all")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse> getAllPostsAdmin(Pageable pageable) {
        Page<BlogPostResponse> posts = blogService.getAllPosts(pageable);
        return ResponseEntity.ok(ApiResponse.builder().success(true).data(posts).build());
    }

    @PostMapping("/admin")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse> createPost(@Valid @RequestBody BlogRequest request,
                                                  @AuthenticationPrincipal UserDetails userDetails) {
        BlogPostResponse post = blogService.createPost(request, userDetails.getUsername());
        return ResponseEntity.ok(ApiResponse.builder()
                .success(true).message("Blog post created").data(post).build());
    }

    @PutMapping("/admin/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse> updatePost(@PathVariable String id,
                                                  @Valid @RequestBody BlogRequest request) {
        BlogPostResponse post = blogService.updatePost(id, request);
        return ResponseEntity.ok(ApiResponse.builder()
                .success(true).message("Blog post updated").data(post).build());
    }

    @DeleteMapping("/admin/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse> deletePost(@PathVariable String id) {
        blogService.deletePost(id);
        return ResponseEntity.ok(ApiResponse.builder()
                .success(true).message("Blog post deleted").build());
    }
}