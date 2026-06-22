package com.duhuong.duhuongbe.service;

import com.duhuong.duhuongbe.dto.response.CategoryResponse;
import java.util.List;

public interface CategoryService {
    List<CategoryResponse> getAllCategories();
}