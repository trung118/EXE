package com.duhuong.duhuongbe.service.impl;

import com.duhuong.duhuongbe.dto.request.ComboRequest;
import com.duhuong.duhuongbe.dto.response.ComboResponse;
import com.duhuong.duhuongbe.dto.response.ProductResponse;
import com.duhuong.duhuongbe.entity.Combo;
import com.duhuong.duhuongbe.entity.Product;
import com.duhuong.duhuongbe.repository.ComboRepository;
import com.duhuong.duhuongbe.repository.ProductRepository;
import com.duhuong.duhuongbe.service.ComboService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ComboServiceImpl implements ComboService {
    private final ComboRepository comboRepository;
    private final ProductRepository productRepository;
    
    @Override
    public List<ComboResponse> getAllCombos() {
        return comboRepository.findAll().stream()
            .map(this::toResponse)
            .collect(Collectors.toList());
    }
    
    @Override
    public ComboResponse getCombo(String id) {
        Combo combo = comboRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Combo not found"));
        return toResponse(combo);
    }
    
    @Override
    @Transactional
    public ComboResponse createCombo(ComboRequest request) {
        Combo combo = new Combo();
        combo.setName(request.getName());
        combo.setDescription(request.getDescription());
        combo.setPrice(request.getPrice());
        combo.setGiftSet(request.isGiftSet());
        combo.setImageUrl(request.getImageUrl());
        
        if (request.getProductIds() != null) {
            List<Product> products = productRepository.findAllById(request.getProductIds());
            combo.setProducts(products);
        }
        
        combo = comboRepository.save(combo);
        return toResponse(combo);
    }
    
    @Override
    @Transactional
    public ComboResponse updateCombo(String id, ComboRequest request) {
        Combo combo = comboRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Combo not found"));
        
        combo.setName(request.getName());
        combo.setDescription(request.getDescription());
        combo.setPrice(request.getPrice());
        combo.setGiftSet(request.isGiftSet());
        combo.setImageUrl(request.getImageUrl());
        
        if (request.getProductIds() != null) {
            List<Product> products = productRepository.findAllById(request.getProductIds());
            combo.setProducts(products);
        }
        
        combo = comboRepository.save(combo);
        return toResponse(combo);
    }
    
    @Override
    public void deleteCombo(String id) {
        comboRepository.deleteById(id);
    }
    
    private ComboResponse toResponse(Combo combo) {
        return ComboResponse.builder()
            .id(combo.getId())
            .name(combo.getName())
            .description(combo.getDescription())
            .price(combo.getPrice())
            .giftSet(combo.isGiftSet())
            .imageUrl(combo.getImageUrl())
            .totalValue(combo.totalValue())
            .products(combo.getProducts().stream()
                .map(p -> ProductResponse.builder()
                    .id(p.getId())
                    .name(p.getName())
                    .price(p.getPrice())
                    .build())
                .collect(Collectors.toList()))
            .build();
    }
}