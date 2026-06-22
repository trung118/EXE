package com.duhuong.duhuongbe.service.impl;

import com.duhuong.duhuongbe.dto.request.BlogRequest;
import com.duhuong.duhuongbe.dto.response.BlogPostResponse;
import com.duhuong.duhuongbe.entity.BlogPost;
import com.duhuong.duhuongbe.entity.User;
import com.duhuong.duhuongbe.repository.BlogPostRepository;
import com.duhuong.duhuongbe.repository.UserRepository;
import com.duhuong.duhuongbe.service.BlogService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class BlogServiceImpl implements BlogService {
    private final BlogPostRepository blogPostRepository;
    private final UserRepository userRepository;

    @Override
    public Page<BlogPostResponse> getAllPublishedPosts(Pageable pageable) {
        return blogPostRepository.findByPublishedTrue(pageable)
                .map(post -> toResponse(post, true));
    }

    @Override
    public BlogPostResponse getPostBySlug(String slug) {
        BlogPost post = blogPostRepository.findBySlugAndPublishedTrue(slug)
                .orElseThrow(() -> new RuntimeException("Blog post not found"));
        return toResponse(post, false);
    }

    @Override
    public Page<BlogPostResponse> getAllPosts(Pageable pageable) {
        return blogPostRepository.findAll(pageable)
                .map(post -> toResponse(post, false));
    }

    @Override
    public BlogPostResponse createPost(BlogRequest request, String authorEmail) {
        User author = userRepository.findByEmail(authorEmail)
                .orElseThrow(() -> new RuntimeException("User not found"));

        BlogPost post = new BlogPost();
        post.setTitle(request.getTitle());
        post.setSlug(generateSlug(request.getTitle()));
        post.setContent(request.getContent());
        post.setSummary(request.getSummary());
        post.setImageUrl(request.getImageUrl());
        post.setPublished(request.isPublished());
        post.setAuthor(author);

        return toResponse(blogPostRepository.save(post), false);
    }

    @Override
    public BlogPostResponse updatePost(String id, BlogRequest request) {
        BlogPost post = blogPostRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Blog post not found"));

        post.setTitle(request.getTitle());
        post.setContent(request.getContent());
        post.setSummary(request.getSummary());
        post.setImageUrl(request.getImageUrl());
        post.setPublished(request.isPublished());
        // Regenerate slug only if title changed
        post.setSlug(generateSlug(request.getTitle()));

        return toResponse(blogPostRepository.save(post), false);
    }

    @Override
    public void deletePost(String id) {
        if (!blogPostRepository.existsById(id))
            throw new RuntimeException("Blog post not found");
        blogPostRepository.deleteById(id);
    }

    // ── Helpers ───────────────────────────────────────────────────────────────

    /**
     * @param truncateContent if true, content is trimmed to 200 chars for list views
     */
    private BlogPostResponse toResponse(BlogPost post, boolean truncateContent) {
        String content = post.getContent();
        if (truncateContent && content != null && content.length() > 200) {
            content = content.substring(0, 200) + "...";
        }
        return BlogPostResponse.builder()
                .id(post.getId())
                .title(post.getTitle())
                .slug(post.getSlug())
                .summary(post.getSummary())
                .content(content)
                .imageUrl(post.getImageUrl())
                .published(post.isPublished())
                .authorName(post.getAuthor() != null ? post.getAuthor().getName() : null)
                .createdAt(post.getCreatedAt())
                .updatedAt(post.getUpdatedAt())
                .build();
    }

    private String generateSlug(String title) {
        return title.toLowerCase()
                .replaceAll("[àáạảãâầấậẩẫăằắặẳẵ]", "a")
                .replaceAll("[èéẹẻẽêềếệểễ]", "e")
                .replaceAll("[ìíịỉĩ]", "i")
                .replaceAll("[òóọỏõôồốộổỗơờớợởỡ]", "o")
                .replaceAll("[ùúụủũưừứựửữ]", "u")
                .replaceAll("[ỳýỵỷỹ]", "y")
                .replaceAll("[đ]", "d")
                .replaceAll("[^a-z0-9\\s-]", "")
                .replaceAll("\\s+", "-")
                .replaceAll("-+", "-")
                .replaceAll("^-|-$", "");
    }
}