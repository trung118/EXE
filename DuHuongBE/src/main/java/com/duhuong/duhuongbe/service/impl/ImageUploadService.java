package com.duhuong.duhuongbe.service.impl;

import com.duhuong.duhuongbe.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;
import software.amazon.awssdk.core.sync.RequestBody;
import software.amazon.awssdk.services.s3.S3Client;
import software.amazon.awssdk.services.s3.model.PutObjectRequest;

import java.io.IOException;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class ImageUploadService {

    @Value("${aws.s3.bucket}")
    private String bucketName;

    @Value("${aws.s3.base-url}")
    private String baseUrl; // e.g. https://duhuong-uploads.s3.ap-southeast-2.amazonaws.com

    private final S3Client s3Client;

    private final ProductRepository productRepository;
    private final ComboRepository comboRepository;
    private final BlogPostRepository blogPostRepository;
    private final BankInfoRepository bankInfoRepository;

    public String uploadProductImage(String productId, MultipartFile file) throws IOException {
        var product = productRepository.findById(productId)
                .orElseThrow(() -> new RuntimeException("Product not found"));
        String url = save(file);
        product.setImageUrl(url);
        productRepository.save(product);
        return url;
    }

    public String uploadComboImage(String comboId, MultipartFile file) throws IOException {
        var combo = comboRepository.findById(comboId)
                .orElseThrow(() -> new RuntimeException("Combo not found"));
        String url = save(file);
        combo.setImageUrl(url);
        comboRepository.save(combo);
        return url;
    }

    public String uploadBlogImage(String blogId, MultipartFile file) throws IOException {
        var post = blogPostRepository.findById(blogId)
                .orElseThrow(() -> new RuntimeException("Blog post not found"));
        String url = save(file);
        post.setImageUrl(url);
        blogPostRepository.save(post);
        return url;
    }

    public String uploadBankQr(MultipartFile file) throws IOException {
        var bank = bankInfoRepository.findFirstByOrderByUpdatedAtDesc()
                .orElseThrow(() -> new RuntimeException("Bank info not set up yet — call PUT /api/bank-info first"));
        String url = save(file);
        bank.setQrImageUrl(url);
        bankInfoRepository.save(bank);
        return url;
    }

    // ── Core save logic ───────────────────────────────────────────────────────

    private String save(MultipartFile file) throws IOException {
        validate(file);
        System.out.println("Upload received: " + file.getOriginalFilename()
                + " | size: " + file.getSize()
                + " | contentType: " + file.getContentType());

        String ext = getExtension(file.getOriginalFilename());
        String filename = UUID.randomUUID() + "." + ext;

        byte[] bytes = file.getBytes();

        PutObjectRequest request = PutObjectRequest.builder()
                .bucket(bucketName)
                .key(filename)
                .contentType(file.getContentType())
                .contentLength((long) bytes.length)   // explicit, always accurate
                .build();

        s3Client.putObject(request, RequestBody.fromBytes(bytes));

        return baseUrl + "/" + filename;
    }

    private void validate(MultipartFile file) {
        if (file.isEmpty()) throw new RuntimeException("File is empty");
        String ext = getExtension(file.getOriginalFilename()).toLowerCase();
        if (!ext.matches("jpg|jpeg|png|webp|gif"))
            throw new RuntimeException("Only image files allowed (jpg, jpeg, png, webp, gif)");
        if (file.getSize() > 5 * 1024 * 1024)
            throw new RuntimeException("File size must be under 5MB");
    }

    private String getExtension(String filename) {
        if (filename == null || !filename.contains(".")) return "jpg";
        return filename.substring(filename.lastIndexOf(".") + 1);
    }
}