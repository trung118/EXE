package com.duhuong.duhuongbe.service.impl;

import com.duhuong.duhuongbe.dto.response.CategoryResponse;
import com.duhuong.duhuongbe.repository.CategoryRepository;
import com.duhuong.duhuongbe.service.CategoryService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class CategoryServiceImpl implements CategoryService {
    private final CategoryRepository categoryRepository;
    
    @Override
    public List<CategoryResponse> getAllCategories() {
        return categoryRepository.findAll().stream()
            .map(cat -> CategoryResponse.builder()
                .id(cat.getId())
                .name(cat.getName())
                .slug(cat.getSlug())
                .description(cat.getDescription())
                .build())
            .collect(Collectors.toList());
    }
}