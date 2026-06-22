package com.duhuong.duhuongbe.controller;

import com.duhuong.duhuongbe.dto.response.ApiResponse;
import com.duhuong.duhuongbe.service.impl.ImageUploadService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;

@RestController
@RequiredArgsConstructor
public class FileUploadController {

    private final ImageUploadService imageUploadService;

    /** Upload image and immediately set it as the product's imageUrl */
    @PostMapping("/api/products/{id}/image")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse> uploadProductImage(@PathVariable String id,
                                                          @RequestParam("file") MultipartFile file) throws IOException {
        String url = imageUploadService.uploadProductImage(id, file);
        return ok(url);
    }

    /** Upload image and immediately set it as the combo's imageUrl */
    @PostMapping("/api/combos/{id}/image")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse> uploadComboImage(@PathVariable String id,
                                                        @RequestParam("file") MultipartFile file) throws IOException {
        String url = imageUploadService.uploadComboImage(id, file);
        return ok(url);
    }

    /** Upload image and immediately set it as the blog post's imageUrl */
    @PostMapping("/api/blogs/admin/{id}/image")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse> uploadBlogImage(@PathVariable String id,
                                                       @RequestParam("file") MultipartFile file) throws IOException {
        String url = imageUploadService.uploadBlogImage(id, file);
        return ok(url);
    }

    /** Upload static QR image and immediately set it as the bank info's qrImageUrl */
    @PostMapping("/api/bank-info/qr")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse> uploadBankQr(@RequestParam("file") MultipartFile file) throws IOException {
        String url = imageUploadService.uploadBankQr(file);
        return ok(url);
    }

    private ResponseEntity<ApiResponse> ok(String url) {
        return ResponseEntity.ok(ApiResponse.builder()
            .success(true)
            .message("Image uploaded successfully")
            .data(url)
            .build());
    }
}
