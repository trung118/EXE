// src/types/product.ts
export type ProductType = 'CANDLE' | 'TEALIGHT' | 'MATCH'

interface BaseProduct {
  id: string
  slug: string
  name: string
  category: string
  categoryIcon: string
  price: number
  stockQuantity: number
  images: string[]
  description: string
  productType: ProductType
}

export interface CandleProduct extends BaseProduct {
  productType: 'CANDLE'
  burnTime?: number
  weight?: number
  wickType?: string
  ingredient?: string
  minRange?: number
  maxRange?: number
  origin?: string
  scent?: string
  instructions?: string
  details: string[]
}

export interface TealightProduct extends BaseProduct {
  productType: 'TEALIGHT'
}

export interface MatchProduct extends BaseProduct {
  productType: 'MATCH'
}

export type Product = CandleProduct | TealightProduct | MatchProduct

// Type guards
export const isCandle = (p: Product): p is CandleProduct => p.productType === 'CANDLE'
export const isTealight = (p: Product): p is TealightProduct => p.productType === 'TEALIGHT'
export const isMatch = (p: Product): p is MatchProduct => p.productType === 'MATCH'

// export const products: Product[] = [
//   {
//     id: '1',
//     slug: 'rung-thong-sau-mua',
//     name: 'Rừng Thông Sau Mưa',
//     category: 'Hương Gỗ',
//     categoryIcon: '🪵',
//     price: 285000,
//     burnTime: 45,
//     weight: 200,
//     description: 'Mùi hương gỗ thông tươi mát sau cơn mưa rừng, kết hợp với xạ hương nhẹ nhàng và một chút hắc y thảo.',
//     details: [
//       '60% sáp dừa Việt Nam',
//       'Bấc bông tự nhiên',
//       'Tinh dầu thông & xạ hương',
//       'Cháy sạch, không khói độc',
//       'Thời gian cháy: ~45 giờ',
//     ],
//     images: [
//       'https://images.unsplash.com/photo-1608181831718-f6e9e7e1b081?w=800&q=80',
//       'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=800&q=80',
//     ],
//     bestseller: true,
//   },
//   {
//     id: '2',
//     slug: 'vuon-nhai-dem-he',
//     name: 'Vườn Nhài Đêm Hè',
//     category: 'Hương Hoa',
//     categoryIcon: '🌸',
//     price: 265000,
//     burnTime: 40,
//     weight: 180,
//     description: 'Hương nhài trắng dịu dàng của đêm hè Việt Nam, thoang thoảng sả chanh và hoa nhài Bắc Bộ.',
//     details: [
//       '60% sáp dừa Việt Nam',
//       'Bấc bông tự nhiên',
//       'Tinh dầu nhài & sả chanh',
//       'Cháy sạch, không khói độc',
//       'Thời gian cháy: ~40 giờ',
//     ],
//     images: [
//       'https://images.unsplash.com/photo-1599305090598-fe179d501227?w=800&q=80',
//       'https://images.unsplash.com/photo-1574270981993-4b50a9d0e4d4?w=800&q=80',
//     ],
//     bestseller: true,
//   },
//   {
//     id: '3',
//     slug: 'cam-sa-buoi-sang',
//     name: 'Cam Sả Buổi Sáng',
//     category: 'Hương Trái Cây',
//     categoryIcon: '🍊',
//     price: 245000,
//     burnTime: 42,
//     weight: 180,
//     description: 'Năng lượng sáng tươi của cam ngọt kết hợp sả thơm — mùi hương đánh thức giác quan và tinh thần.',
//     details: [
//       '60% sáp dừa Việt Nam',
//       'Bấc bông tự nhiên',
//       'Tinh dầu cam & sả',
//       'Cháy sạch, không khói độc',
//       'Thời gian cháy: ~42 giờ',
//     ],
//     images: [
//       'https://images.unsplash.com/photo-1620206343767-7da98185edd4?w=800&q=80',
//       'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=800&q=80',
//     ],
//     bestseller: true,
//   },
//   {
//     id: '4',
//     slug: 'oai-huong-binh-yen',
//     name: 'Oải Hương Bình Yên',
//     category: 'Hương Hoa',
//     categoryIcon: '💜',
//     price: 265000,
//     burnTime: 40,
//     weight: 200,
//     description: 'Oải hương Provence thư giãn, nhẹ nhàng và bình yên — lý tưởng cho giờ thiền định hoặc trước khi ngủ.',
//     details: [
//       '60% sáp dừa Việt Nam',
//       'Bấc bông tự nhiên',
//       'Tinh dầu oải hương Provence',
//       'Cháy sạch, không khói độc',
//       'Thời gian cháy: ~40 giờ',
//     ],
//     images: [
//       'https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=800&q=80',
//     ],
//   },
//   {
//     id: '5',
//     slug: 'tram-huong-co-tu',
//     name: 'Trầm Hương Cổ Tự',
//     category: 'Hương Gỗ',
//     categoryIcon: '🪵',
//     price: 315000,
//     burnTime: 50,
//     weight: 220,
//     description: 'Hương trầm cổ kính, sâu lắng và linh thiêng — gợi nhớ không gian yên tịnh của những ngôi chùa cổ.',
//     details: [
//       '60% sáp dừa Việt Nam',
//       'Bấc bông tự nhiên',
//       'Tinh dầu trầm hương Khánh Hòa',
//       'Cháy sạch, không khói độc',
//       'Thời gian cháy: ~50 giờ',
//     ],
//     images: [
//       'https://images.unsplash.com/photo-1603204077779-bed963ea7d0e?w=800&q=80',
//     ],
//     newArrival: true,
//   },
//   {
//     id: '6',
//     slug: 'bien-xanh-buoi-chieu',
//     name: 'Biển Xanh Buổi Chiều',
//     category: 'Hương Biển',
//     categoryIcon: '🌊',
//     price: 255000,
//     burnTime: 38,
//     weight: 180,
//     description: 'Hương biển mặn mà của buổi chiều tà, kết hợp muối biển, rong biển và gió mát từ đại dương.',
//     details: [
//       '60% sáp dừa Việt Nam',
//       'Bấc bông tự nhiên',
//       'Tinh dầu biển & muối khoáng',
//       'Cháy sạch, không khói độc',
//       'Thời gian cháy: ~38 giờ',
//     ],
//     images: [
//       'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=800&q=80',
//     ],
//     newArrival: true,
//   },
// ]
//
export const giftSets = [
  {
    id: 'hop-qua-thu-gian',
    name: 'Hộp Quà Thư Giãn',
    price: 750000,
    image: 'https://images.unsplash.com/photo-1607344645866-009c320b63e0?w=800&q=80',
    items: ['Oải Hương Bình Yên 200g', 'Vườn Nhài Đêm Hè 150g', 'Hộp gỗ + diêm thủ công'],
  },
  {
    id: 'hop-qua-thien-dinh',
    name: 'Hộp Quà Thiền Định',
    price: 890000,
    image: 'https://images.unsplash.com/photo-1607344645866-009c320b63e0?w=800&q=80',
    items: ['Trầm Hương Cổ Tự 220g', 'Rừng Thông Sau Mưa 200g', 'Khay gốm Bát Tràng'],
  },
  {
    id: 'hop-qua-vui-xuan',
    name: 'Hộp Quà Vui Xuân',
    price: 650000,
    image: 'https://images.unsplash.com/photo-1607344645866-009c320b63e0?w=800&q=80',
    items: ['Cam Sả Buổi Sáng 180g', 'Vườn Nhài Đêm Hè 150g', 'Túi vải canvas D\'Hug'],
  },
  {
    id: 'hop-qua-bien-xanh',
    name: 'Hộp Quà Biển Xanh',
    price: 580000,
    image: 'https://images.unsplash.com/photo-1607344645866-009c320b63e0?w=800&q=80',
    items: ['Biển Xanh Buổi Chiều 180g', 'Cam Sả Buổi Sáng 150g', 'Đế nến ceramic'],
  },
]

export const testimonials = [
  {
    id: 1,
    name: 'Minh Thư',
    location: 'TP. HCM',
    rating: 5,
    text: 'Mùi rất tự nhiên, không gắt như nến công nghiệp. Đốt cả tối không bị nhức đầu.',
  },
  {
    id: 2,
    name: 'Anh Khoa',
    location: 'Hà Nội',
    rating: 5,
    text: 'Quà tặng sinh nhật mẹ — bao bì đẹp, mẹ mê mẩn. Sẽ mua lại.',
  },
  {
    id: 3,
    name: 'Hà Linh',
    location: 'Đà Nẵng',
    rating: 5,
    text: "Mùi 'Rừng Thông Sau Mưa' đúng như tên gọi. Đốt trước khi ngủ rất thư thái.",
  },
]
