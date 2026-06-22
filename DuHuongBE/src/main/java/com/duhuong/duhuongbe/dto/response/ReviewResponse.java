package com.duhuong.duhuongbe.dto.response;

import lombok.Builder;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalDateTime;

@Getter
@Setter
@Builder
public class ReviewResponse {
    private String id;
    private String customerName;
    private Integer rating;
    private String comment;
    private LocalDateTime createdAt;
    private Boolean approved;
}