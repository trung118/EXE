package com.duhuong.duhuongbe.service;

import com.duhuong.duhuongbe.dto.request.ProductRequest;
import com.duhuong.duhuongbe.dto.response.ProductResponse;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

public interface ProductService {
    Page<ProductResponse> getAllProducts(Pageable pageable);
    ProductResponse getProduct(String id);
    Page<ProductResponse> getProductsByCategory(String categoryId, Pageable pageable);
    ProductResponse createProduct(ProductRequest request);
    ProductResponse updateProduct(String id, ProductRequest request);
    void deleteProduct(String id);
}