package com.duhuong.duhuongbe.dto.response;

import lombok.Builder;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalDateTime;

@Getter
@Setter
@Builder
public class BlogPostResponse {
    private String id;
    private String title;
    private String slug;
    private String imageUrl;
    private String content;
    private String summary;
    private String authorName;
    private boolean published;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}