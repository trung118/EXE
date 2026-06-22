package com.duhuong.duhuongbe.dto.response;

import lombok.Builder;
import lombok.Getter;
import lombok.Setter;

import java.util.List;

@Getter
@Setter
@Builder
public class ScentProfileResponse {
    private String moodDescription;
    private String usageContext;
    private List<ScentNoteResponse> scentNotes;
    
    @Getter
    @Setter
    @Builder
    public static class ScentNoteResponse {
        private String name;
        private String tier;
        private String description;
    }
}