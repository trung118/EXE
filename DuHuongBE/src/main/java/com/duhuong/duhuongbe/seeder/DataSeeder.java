package com.duhuong.duhuongbe.seeder;

import com.duhuong.duhuongbe.entity.*;
import com.duhuong.duhuongbe.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;
import java.math.BigDecimal;
import java.util.List;

@Component
@RequiredArgsConstructor
public class DataSeeder implements CommandLineRunner {
    private final UserRepository userRepository;
    private final CategoryRepository categoryRepository;
    private final ProductRepository productRepository;
    private final ScentNoteRepository scentNoteRepository;
    private final ScentProfileRepository scentProfileRepository;
    private final ComboRepository comboRepository;
    private final BlogPostRepository blogPostRepository;
    private final BankInfoRepository bankInfoRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    @Transactional
    public void run(String... args) throws Exception {
        if (userRepository.count() > 0) return;

        // ── Users ─────────────────────────────────────────────────────────────

        User admin = new User();
        admin.setName("Admin User");
        admin.setEmail("admin@duhuong.duhuongbe.com");
        admin.setPassword(passwordEncoder.encode("admin123"));
        admin.setRole(Role.ROLE_ADMIN);
        admin.setPhone("0123456789");
        admin.setAddress("123 Admin Street");
        userRepository.save(admin);

        User user = new User();
        user.setName("Nguyen Van A");
        user.setEmail("user@example.com");
        user.setPassword(passwordEncoder.encode("user123"));
        user.setRole(Role.ROLE_USER);
        user.setPhone("0987654321");
        user.setAddress("456 User Street");
        userRepository.save(user);

        // ── Categories ────────────────────────────────────────────────────────

        Category floral = new Category();
        floral.setName("Hoa Cỏ");
        floral.setSlug("hoa-co");
        floral.setDescription("Hương thơm từ hoa cỏ thiên nhiên");
        categoryRepository.save(floral);

        Category woody = new Category();
        woody.setName("Gỗ Ấm");
        woody.setSlug("go-am");
        woody.setDescription("Hương gỗ ấm áp, sang trọng");
        categoryRepository.save(woody);

        Category fresh = new Category();
        fresh.setName("Tươi Mát");
        fresh.setSlug("tuoi-mat");
        fresh.setDescription("Hương biển, cam chanh, bạc hà");
        categoryRepository.save(fresh);

        // ── Scent Notes ───────────────────────────────────────────────────────

        ScentNote lavender = new ScentNote();
        lavender.setName("Hoa Oải Hương");
        lavender.setTier(ScentNote.NoteTier.TOP);
        lavender.setDescription("Thư giãn, dễ chịu");
        scentNoteRepository.save(lavender);

        ScentNote vanilla = new ScentNote();
        vanilla.setName("Vanilla");
        vanilla.setTier(ScentNote.NoteTier.HEART);
        vanilla.setDescription("Ngọt ngào, ấm áp");
        scentNoteRepository.save(vanilla);

        ScentNote sandalwood = new ScentNote();
        sandalwood.setName("Gỗ Đàn Hương");
        sandalwood.setTier(ScentNote.NoteTier.BASE);
        sandalwood.setDescription("Sâu lắng, tinh tế");
        scentNoteRepository.save(sandalwood);

        ScentNote ocean = new ScentNote();
        ocean.setName("Hương Biển");
        ocean.setTier(ScentNote.NoteTier.TOP);
        ocean.setDescription("Tươi mát, trong lành");
        scentNoteRepository.save(ocean);

        ScentNote mint = new ScentNote();
        mint.setName("Bạc Hà");
        mint.setTier(ScentNote.NoteTier.HEART);
        mint.setDescription("Mát lạnh, tỉnh táo");
        scentNoteRepository.save(mint);

        // ── Products ──────────────────────────────────────────────────────────

        Product product1 = new Product();
        product1.setName("Nến Oải Hương & Vanilla");
        product1.setDescription("Hương thơm dịu nhẹ từ oải hương kết hợp vanilla, mang lại cảm giác thư giãn tuyệt đối. Sáp dừa 60% an toàn cho sức khỏe, không khói đen.");
        product1.setPrice(new BigDecimal("199000"));
        product1.setStockQuantity(50);
        product1.setBurnTimeHours(40);
        product1.setWeightGrams(200);
        product1.setWickType("Bấc gỗ");
        product1.setImageUrl("/images/candle-lavender.jpg");
        product1.setCategory(floral);
        product1.setActive(true);
        productRepository.save(product1);

        Product product2 = new Product();
        product2.setName("Nến Gỗ Đàn Hương");
        product2.setDescription("Hương gỗ ấm áp, phù hợp cho không gian phòng khách hoặc thư viện. Mang lại cảm giác như đang ngồi bên lò sưởi.");
        product2.setPrice(new BigDecimal("249000"));
        product2.setStockQuantity(30);
        product2.setBurnTimeHours(50);
        product2.setWeightGrams(220);
        product2.setWickType("Bấc cotton");
        product2.setImageUrl("/images/candle-sandalwood.jpg");
        product2.setCategory(woody);
        product2.setActive(true);
        productRepository.save(product2);

        Product product3 = new Product();
        product3.setName("Nến Biển Xanh");
        product3.setDescription("Hương biển tươi mát, hương chanh và bạc hà, đưa bạn đến bờ biển Nha Trang mát rượi.");
        product3.setPrice(new BigDecimal("179000"));
        product3.setStockQuantity(40);
        product3.setBurnTimeHours(35);
        product3.setWeightGrams(180);
        product3.setWickType("Bấc gỗ");
        product3.setImageUrl("/images/candle-ocean.jpg");
        product3.setCategory(fresh);
        product3.setActive(true);
        productRepository.save(product3);

        // ── Scent Profiles ────────────────────────────────────────────────────

        ScentProfile profile1 = new ScentProfile();
        profile1.setProduct(product1);
        profile1.setMoodDescription("Thư giãn, dễ chịu, xua tan căng thẳng");
        profile1.setUsageContext("Phòng ngủ, đọc sách, thiền định");
        profile1.setScentNotes(List.of(lavender, vanilla));
        scentProfileRepository.save(profile1);

        ScentProfile profile2 = new ScentProfile();
        profile2.setProduct(product2);
        profile2.setMoodDescription("Ấm áp, sang trọng, sâu lắng");
        profile2.setUsageContext("Phòng khách, làm việc, họp mặt bạn bè");
        profile2.setScentNotes(List.of(sandalwood));
        scentProfileRepository.save(profile2);

        ScentProfile profile3 = new ScentProfile();
        profile3.setProduct(product3);
        profile3.setMoodDescription("Tươi mát, năng động, sảng khoái");
        profile3.setUsageContext("Phòng tắm, phòng tập, không gian làm việc");
        profile3.setScentNotes(List.of(ocean, mint));
        scentProfileRepository.save(profile3);

        // ── Combo ─────────────────────────────────────────────────────────────

        Combo giftSet = new Combo();
        giftSet.setName("Set Quà Tặng D'Hug");
        giftSet.setDescription("Set quà tặng cao cấp bao gồm 3 cây nến thơm + bật lửa gỗ + thiệp chúc mừng");
        giftSet.setPrice(new BigDecimal("590000"));
        giftSet.setGiftSet(true);
        giftSet.setProducts(List.of(product1, product2, product3));
        giftSet.setImageUrl("/images/gift-set.jpg");
        comboRepository.save(giftSet);

        // ── Blog Posts ────────────────────────────────────────────────────────

        BlogPost blog1 = new BlogPost();
        blog1.setTitle("Cách đốt nến không bị lõm mặt");
        blog1.setSlug("cach-dot-nen-khong-bi-lom-mat");
        blog1.setSummary("Hướng dẫn chi tiết cách đốt nến thơm đúng cách, tránh tình trạng lõm mặt kém thẩm mỹ");
        blog1.setContent("Để nến cháy đều và không bị lõm mặt, bạn cần đốt nến đủ lâu cho đến khi lớp sáp trên cùng tan chảy hoàn toàn. Thời gian lý tưởng là 2-3 giờ mỗi lần đốt. Cắt bấc nến trước mỗi lần đốt khoảng 5mm để ngọn lửa ổn định và không tạo khói đen.");
        blog1.setImageUrl("/images/blog-candle-tips.jpg");
        blog1.setAuthor(admin);
        blog1.setPublished(true);
        blogPostRepository.save(blog1);

        BlogPost blog2 = new BlogPost();
        blog2.setTitle("Nến thơm và lợi ích cho sức khỏe tinh thần");
        blog2.setSlug("nen-thom-va-loi-ich-suc-khoe-tinh-than");
        blog2.setSummary("Khám phá cách nến thơm giúp giảm stress, cải thiện giấc ngủ và nâng cao tâm trạng");
        blog2.setContent("Liệu pháp hương thơm (aromatherapy) đã được nghiên cứu và chứng minh có nhiều lợi ích cho sức khỏe tinh thần. Hương oải hương giúp giảm lo âu, hương cam giúp cải thiện tâm trạng, hương bạc hà giúp tăng sự tập trung. Sử dụng nến thơm 30 phút trước khi ngủ giúp cơ thể thư giãn và đi vào giấc ngủ dễ dàng hơn.");
        blog2.setImageUrl("/images/blog-aromatherapy.jpg");
        blog2.setAuthor(admin);
        blog2.setPublished(true);
        blogPostRepository.save(blog2);

        // ── Bank Info (for BANK_TRANSFER payment) ─────────────────────────────
        // Admin can update this later via PUT /api/bank-info
        // bankId "970436" = Vietcombank — change to your actual bank
        // See full list at: https://api.vietqr.io/v2/banks

        BankInfo bankInfo = new BankInfo();
        bankInfo.setBankName("Vietcombank");
        bankInfo.setAccountNumber("1234567890");
        bankInfo.setAccountName("NGUYEN VAN A");
        bankInfo.setBankId("970436");
        // qrImageUrl left null — admin uploads static QR later if needed
        bankInfoRepository.save(bankInfo);

        System.out.println("✅ Data seeding completed successfully!");
    }
}