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
    private final ComboRepository comboRepository;
    private final BlogPostRepository blogPostRepository;
    private final BankInfoRepository bankInfoRepository;
    private final PasswordEncoder passwordEncoder;
    private final PromotionalRuleRepository promoRuleRepository;

    // Removed: ScentNoteRepository, ScentProfileRepository

    private static final String IMG = "https://duhuong-uploads.s3.ap-southeast-2.amazonaws.com/";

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

        Category mocTra = new Category();
        mocTra.setName("Mộc Trà");
        mocTra.setSlug("moc-tra");
        mocTra.setDescription("Bộ sưu tập nến thơm lấy cảm hứng từ trà và thiên nhiên.");
        categoryRepository.save(mocTra);

// ── Products ──────────────────────────────────────────────────────────

        Candle suongTra = new Candle();
        suongTra.setName("Nến Thơm Cao Cấp - Sương Trà");
        suongTra.setDescription("""
Sự kết hợp của trà trắng, hoa mộc tê và hơi nước sau cơn mưa tạo nên cảm giác trong trẻo,
mềm mại như buổi sớm đầu ngày.

Hương chính:
• Trà trắng
• Hoa mộc tê
• Hương mưa
""");
        suongTra.setPrice(new BigDecimal("329000"));
        suongTra.setStockQuantity(100);
        suongTra.setBurnTimeHours(40);
        suongTra.setWeightGrams(220);
        suongTra.setWickType("Bấc gỗ tự nhiên");
        suongTra.setImageUrl(IMG + "suong-tra.png");
        suongTra.setCategory(mocTra);
        suongTra.setIngredient("""
60% sáp dừa tự nhiên,
sáp đậu nành,
sáp ong,
tinh dầu thơm
""");
        suongTra.setScent("Trà trắng • Hoa mộc tê • Hương mưa");
        suongTra.setMinRange(new BigDecimal("15"));
        suongTra.setMaxRange(new BigDecimal("20"));
        suongTra.setOrigin("Việt Nam");
        suongTra.setInstructions("""
• Cắt bấc gỗ còn khoảng 3–5 mm trước mỗi lần đốt.
• Lần đốt đầu tiên nên để nến cháy 2–3 giờ để bề mặt sáp tan đều.
• Không đốt quá 4 giờ liên tục.
• Đặt nến trên bề mặt phẳng, tránh gió và xa vật dễ cháy.
• Đậy nắp sau khi sử dụng để giữ hương thơm lâu hơn.
""");
        suongTra.setActive(true);
        productRepository.save(suongTra);

        Candle suongMoc = new Candle();
        suongMoc.setName("Nến Thơm Cao Cấp - Sương Mộc");
        suongMoc.setDescription("""
Hương trà xanh thanh mát hòa quyện cùng nốt hương hổ phách trầm ấm
và chút hoa dại dịu nhẹ.

Một mùi hương giúp không gian trở nên tĩnh lặng,
thư thái và cân bằng.

Hương chính:
• Hổ phách
• Trà xanh
• Hoa dại
""");
        suongMoc.setPrice(new BigDecimal("329000"));
        suongMoc.setStockQuantity(100);
        suongMoc.setBurnTimeHours(40);
        suongMoc.setWeightGrams(220);
        suongMoc.setWickType("Bấc gỗ tự nhiên");
        suongMoc.setImageUrl(IMG + "suong-moc.png");
        suongMoc.setCategory(mocTra);
        suongMoc.setIngredient("""
60% sáp dừa tự nhiên,
sáp đậu nành,
sáp ong,
tinh dầu thơm
""");
        suongMoc.setScent("Hổ phách • Trà xanh • Hoa dại");
        suongMoc.setMinRange(new BigDecimal("15"));
        suongMoc.setMaxRange(new BigDecimal("20"));
        suongMoc.setOrigin("Việt Nam");
        suongMoc.setInstructions("""
• Cắt bấc gỗ còn khoảng 3–5 mm trước mỗi lần đốt.
• Lần đốt đầu tiên nên để nến cháy 2–3 giờ để bề mặt sáp tan đều.
• Không đốt quá 4 giờ liên tục.
• Đặt nến trên bề mặt phẳng, tránh gió và xa vật dễ cháy.
• Đậy nắp sau khi sử dụng để giữ hương thơm lâu hơn.
""");
        suongMoc.setActive(true);
        productRepository.save(suongMoc);

        // ── Combo ─────────────────────────────────────────────────────────────

        Combo mocTraCombo = new Combo();
        mocTraCombo.setName("Combo Mộc Trà");
        mocTraCombo.setDescription("""
Bộ sưu tập Mộc Trà gồm hai hũ nến thơm cao cấp:

🤍 Sương Trà
- Trà trắng
- Hoa mộc tê
- Hương mưa

🖤 Sương Mộc
- Trà xanh
- Hổ phách
- Hoa dại

Combo phù hợp làm quà tặng hoặc dành cho những ai muốn trải nghiệm trọn vẹn
hai mùi hương đầu tiên của Du Hương.

Ưu đãi:
• Tặng 01 hộp que diêm.
• Tặng 02 nến tealight.
• Áp dụng cho 5 đơn hàng đầu tiên.
""");
        mocTraCombo.setPrice(new BigDecimal("659000"));
        mocTraCombo.setGiftSet(true);
        mocTraCombo.setProducts(List.of(suongTra, suongMoc));
        mocTraCombo.setImageUrl(IMG + "combo-moc-tra.jpg");
        comboRepository.save(mocTraCombo);

        // ── Blog Posts ────────────────────────────────────────────────────────

        BlogPost blog1 = new BlogPost();
        blog1.setTitle("Du Hương mách bạn 5 tips sử dụng nến thơm đúng cách !!!");
        blog1.setSlug("5-tips-su-dung-nen-thom-dung-cach");
        blog1.setSummary("5 mẹo đơn giản giúp nến cháy đẹp, tỏa hương tốt hơn và kéo dài tuổi thọ.");
        blog1.setContent("""
Có những mùi hương sẽ đẹp hơn khi được đón nhận đúng cách.

Để mỗi lần thắp nến đều là một khoảng không gian nghỉ ngơi thật sự, Du Hương gửi bạn vài lưu ý nhỏ:

🌿 1. Đốt nến 2–3 giờ trong lần đầu tiên
Hãy để bề mặt sáp tan chảy đều đến mép cốc. Điều này giúp nến cháy đẹp và hạn chế hiện tượng tạo hố sáp.

🪵 2. Tỉa bấc gỗ trước mỗi lần đốt
Nên sử dụng dụng cụ dành riêng cho nến thơm và giữ bấc còn khoảng 3–5 mm để ngọn lửa ổn định, ít khói và hương lan tỏa dịu nhẹ hơn.

🕊️ 3. Đặt nến ở nơi thông thoáng
Không đặt ngay dưới quạt mạnh hoặc cửa sổ có gió lùa để hương thơm khuếch tán tự nhiên.

✨ 4. Tắt nến đúng cách
Dùng dụng cụ dập nến hoặc đậy nắp hũ nến để ngọn lửa tắt từ từ, hạn chế khói và giữ hương thơm tinh khiết.

🤍 5. Đậy nắp khi không sử dụng
Giúp tránh bụi bẩn bám vào sáp và lưu giữ mùi hương lâu hơn cho những lần đốt tiếp theo.

Du Hương – Để mỗi khoảnh khắc luôn có chúng mình đồng hành.
""");
        blog1.setImageUrl(IMG + "blog-5-tips.jpg");
        blog1.setAuthor(admin);
        blog1.setPublished(true);
        blogPostRepository.save(blog1);

        BlogPost blog2 = new BlogPost();
        blog2.setTitle("Vì sao Du Hương lựa chọn sáp dừa cho từng hũ nến?");
        blog2.setSlug("vi-sao-du-huong-lua-chon-sap-dua");
        blog2.setSummary("Khám phá lý do sáp dừa được lựa chọn để tạo nên những hũ nến thơm an toàn, tinh tế và thân thiện với môi trường.");
        blog2.setContent("""
Không phải ngẫu nhiên mà sáp dừa được xem là một trong những loại sáp cao cấp dành cho nến thơm.

Tại Du Hương, chúng mình lựa chọn sáp dừa tự nhiên với mong muốn mang đến một trải nghiệm hương thơm an toàn, tinh tế và bền vững.

✨ Cháy sạch, ít khói
Sáp dừa tạo rất ít muội than và khói trong quá trình đốt, giúp không gian luôn trong lành.

🌿 Lan tỏa hương thơm tự nhiên
Khả năng giữ hương tốt giúp mùi hương khuếch tán đều, nhẹ nhàng và dễ chịu.

🕯️ Thời gian cháy lâu hơn
Sáp dừa cháy chậm và ổn định, giúp mỗi hũ nến đồng hành lâu hơn trong những phút giây thư giãn.

🤍 Thân thiện với môi trường
Được chiết xuất từ nguồn nguyên liệu thực vật tái tạo, sáp dừa là lựa chọn hướng đến lối sống xanh và bền vững.

Chúng mình tin rằng, một hũ nến không chỉ cần thơm mà còn cần mang đến sự an tâm trong từng lần thắp sáng.
""");
        blog2.setImageUrl(IMG + "blog-coconut-wax.jpg");
        blog2.setAuthor(admin);
        blog2.setPublished(true);
        blogPostRepository.save(blog2);

        BlogPost blog3 = new BlogPost();
        blog3.setTitle("Du Hương đã chính thức mở bán!");
        blog3.setSlug("du-huong-da-chinh-thuc-mo-ban");
        blog3.setSummary("Bộ sưu tập Mộc Trà đã sẵn sàng cùng nhiều ưu đãi dành cho những khách hàng đầu tiên.");
        blog3.setContent("""
✨ Du Hương đã chính thức mở bán!

Bộ sưu tập đầu tiên Mộc Trà hiện đã sẵn sàng đến với bạn, gồm hai mùi hương:

🤍 Sương Trà
• Trà trắng
• Hoa mộc tê
• Hương mưa đầu mùa.

🖤 Sương Mộc
• Trà xanh
• Hổ phách
• Hoa dại.

💰 Giá bán: 329.000đ / hũ.

🎁 Ưu đãi khai trương

• 20 đơn hàng đầu tiên mua 01 hũ nến Full Size sẽ được tặng 01 nến tealight của mùi hương còn lại.

• Mua Combo Mộc Trà (02 hũ nến) sẽ được tặng kèm 01 hộp que diêm và 02 nến tealight.

• Áp dụng cho 05 đơn hàng đầu tiên đặt mua combo.

Hy vọng những mùi hương đầu tiên của Du Hương sẽ trở thành một góc bình yên trong không gian sống của bạn – nơi mỗi lần thắp nến là một lần được chậm lại, hít thở sâu và tận hưởng trọn vẹn từng khoảnh khắc.
""");
        blog3.setImageUrl(IMG + "blog-launch.jpg");
        blog3.setAuthor(admin);
        blog3.setPublished(true);
        blogPostRepository.save(blog3);


        // ── Bank Info ─────────────────────────────────────────────────────────

        BankInfo bankInfo = new BankInfo();
        bankInfo.setBankName("BIDV");
        bankInfo.setAccountNumber("8899054638");
        bankInfo.setAccountName("NGUYEN BINH PHUONG NHI");
        bankInfo.setBankId("970418");
        bankInfoRepository.save(bankInfo);

        // ── Tealight & Match (gift products) ──────────────────────────────────

        Category phuKien = new Category();
        phuKien.setName("Phụ Kiện");
        phuKien.setSlug("phu-kien");
        phuKien.setDescription("Phụ kiện đi kèm nến thơm Du Hương.");
        categoryRepository.save(phuKien);

        Tealight tealight = new Tealight();
        tealight.setName("Nến Tealight Du Hương");
        tealight.setDescription("Nến tealight nhỏ xinh, phù hợp để thử mùi hương hoặc trang trí không gian.");
        tealight.setPrice(new BigDecimal("15000"));
        tealight.setStockQuantity(500);
        tealight.setImageUrl(IMG + "tealight.png");
        tealight.setCategory(phuKien);
        tealight.setActive(true);
        productRepository.save(tealight);

        Match match = new Match();
        match.setName("Que Diêm Du Hương");
        match.setDescription("Hộp que diêm thủ công, thiết kế đồng bộ với bộ sưu tập Du Hương.");
        match.setPrice(new BigDecimal("25000"));
        match.setStockQuantity(500);
        match.setImageUrl(IMG + "match.png");
        match.setCategory(phuKien);
        match.setActive(true);
        productRepository.save(match);

        // ── Promotional Rule ──────────────────────────────────────────────────
// First 20 combo orders get 2 tealights + 1 match box
// Two separate rules, one per gift product

        // After comboRepository.save(mocTraCombo):

        PromotionalRule tealightPromo = new PromotionalRule();
        tealightPromo.setName("Tặng nến tealight khi mua Combo Mộc Trà");
        tealightPromo.setTriggerCombo(mocTraCombo);
        tealightPromo.setGiftProduct(tealight);
        tealightPromo.setGiftQuantityPerCombo(2);
        tealightPromo.setActive(true);
        promoRuleRepository.save(tealightPromo);

        PromotionalRule matchPromo = new PromotionalRule();
        matchPromo.setName("Tặng hộp diêm khi mua Combo Mộc Trà");
        matchPromo.setTriggerCombo(mocTraCombo);
        matchPromo.setGiftProduct(match);
        matchPromo.setGiftQuantityPerCombo(1);
        matchPromo.setActive(true);
        promoRuleRepository.save(matchPromo);

        System.out.println("✅ Data seeding completed successfully!");
    }
}