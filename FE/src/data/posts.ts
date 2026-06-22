export interface Post {
  id: string
  slug: string
  title: string
  excerpt: string
  category: string
  date: string
  readTime: number
  image: string
  content: string
}

export const posts: Post[] = [
  {
    id: '1',
    slug: 'sap-dua-vs-paraffin',
    title: 'Vì Sao Sáp Dừa Tốt Hơn Paraffin?',
    excerpt: 'So sánh thành phần và mức độ an toàn giữa hai loại sáp phổ biến.',
    category: 'Kiến Thức',
    date: '2025-05-10',
    readTime: 5,
    image: 'https://images.unsplash.com/photo-1608181831718-f6e9e7e1b081?w=800&q=80',
    content: `
Khi nói đến nến thơm, hai loại sáp phổ biến nhất là paraffin và sáp dừa. Vậy sự khác biệt là gì và tại sao chúng tôi chọn sáp dừa?

## Paraffin là gì?

Paraffin là sản phẩm phụ của quá trình lọc dầu mỏ. Khi đốt cháy, paraffin có thể phát thải các hợp chất hữu cơ dễ bay hơi (VOCs) và các hạt bụi siêu mịn có hại cho sức khỏe.

## Sáp dừa là gì?

Sáp dừa được chiết xuất từ dầu dừa nguyên chất qua quá trình hydro hóa. Đây là nguồn nguyên liệu tái tạo, thân thiện với môi trường và an toàn khi đốt.

## Lợi ích của sáp dừa

- **Cháy sạch hơn**: Ít khói và muội than hơn paraffin
- **An toàn hơn**: Không phát thải chất độc hại
- **Bền hơn**: Nhiệt độ nóng chảy thấp hơn, cháy chậm hơn
- **Thân thiện môi trường**: Nguyên liệu tái tạo từ thiên nhiên

D'Hug sử dụng 60% sáp dừa Việt Nam từ Bến Tre — vừa an toàn, vừa ủng hộ nông dân địa phương.
    `,
  },
  {
    id: '2',
    slug: 'cach-dot-nen-khong-bi-lom',
    title: 'Cách Đốt Nến Không Bị Lõm Mặt',
    excerpt: 'Mẹo nhỏ giúp nến cháy đều và bền hơn từ lần đầu sử dụng.',
    category: 'Hướng Dẫn',
    date: '2025-05-20',
    readTime: 3,
    image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=800&q=80',
    content: `
Hiện tượng nến bị lõm mặt (tunneling) là nỗi ám ảnh của nhiều người dùng nến. Đây là những mẹo để tránh vấn đề này.

## Nguyên nhân lõm mặt

Khi đốt nến lần đầu, nếu tắt quá sớm, sáp chỉ tan ở giữa và đông cứng lại tạo thành "đường hầm". Các lần sau, ngọn lửa chỉ đốt theo đường hầm đó, không lan ra ngoài.

## Cách phòng tránh

### Lần đốt đầu tiên — Quan trọng nhất!
- Để nến cháy ít nhất **1 giờ mỗi 2.5cm đường kính** của nến
- Đảm bảo toàn bộ mặt sáp đã tan hoàn toàn trước khi tắt

### Các lần tiếp theo
- Cắt bấc còn khoảng 5-6mm trước mỗi lần đốt
- Không để nến cháy quá 4 giờ liên tục
- Luôn đặt nến trên mặt phẳng, tránh gió mạnh

D'Hug luôn ghi hướng dẫn sử dụng ở đáy mỗi hũ nến. Hãy đọc kỹ để tận hưởng trọn vẹn!
    `,
  },
  {
    id: '3',
    slug: 'bo-suu-tap-mua-he-2025',
    title: 'Bộ Sưu Tập Mùi Hương Mùa Hè 2025',
    excerpt: 'Sáu hương mới — tươi mát, nhẹ nhàng cho mùa hè Việt Nam.',
    category: 'Bộ Sưu Tập',
    date: '2025-06-01',
    readTime: 4,
    image: 'https://images.unsplash.com/photo-1599305090598-fe179d501227?w=800&q=80',
    content: `
Mùa hè 2025, D'Hug ra mắt bộ sưu tập 6 mùi hương lấy cảm hứng từ thiên nhiên Việt Nam mùa hè.

## Biển Xanh Buổi Chiều
Muối biển, rong biển và gió từ đại dương — gợi nhớ những buổi chiều ở Phú Quốc hay Nha Trang.

## Cam Sả Buổi Sáng  
Năng lượng sáng với cam tươi và sả thơm. Bắt đầu ngày mới thật sảng khoái.

## Vườn Nhài Đêm Hè
Hương nhài dịu dàng trong đêm hè oi ả, gợi hình ảnh những khu vườn Bắc Bộ.

## Dứa Mật Miền Nam
Vị ngọt nhiệt đới của dứa chín mọng kết hợp vanilla ấm áp.

## Tre Xanh Nắng Gió
Hương tre tươi, tinh khiết và xanh mát — như đang đứng trong rừng tre Đà Lạt.

## Gừng Mật Ong
Ấm áp và dịu ngọt — hoàn hảo cho những buổi tối mưa mùa hè.

Bộ sưu tập ra mắt chính thức ngày 15/6/2025. Đăng ký nhận tin để được thông báo sớm nhất!
    `,
  },
]
