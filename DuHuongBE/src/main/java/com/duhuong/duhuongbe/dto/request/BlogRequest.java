package com.duhuong.duhuongbe.dto.request;

import jakarta.validation.constraints.NotBlank;
import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class BlogRequest {

    @NotBlank
    private String title;

    @NotBlank
    private String content;

    private String summary;
    private String imageUrl;
    private boolean published;
}
