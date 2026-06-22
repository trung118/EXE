package com.duhuong.duhuongbe.service.impl;

import com.duhuong.duhuongbe.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.*;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class ImageUploadService {

    @Value("${upload.dir:uploads}")
    private String uploadDir;

    @Value("${upload.base-url:http://localhost:8080/images}")
    private String baseUrl;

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
        Path dir = Paths.get(uploadDir);
        if (!Files.exists(dir)) Files.createDirectories(dir);

        String ext = getExtension(file.getOriginalFilename());
        String filename = UUID.randomUUID() + "." + ext;
        Files.copy(file.getInputStream(), dir.resolve(filename), StandardCopyOption.REPLACE_EXISTING);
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
