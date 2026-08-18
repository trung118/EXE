import { Link } from 'react-router-dom'
import type { Product } from '@/data/products'
import { useCart } from '@/store/cart'

interface ProductCardProps {
  product: Product
}
const BRAND_RED = '#B5281C'

export default function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useCart()

  const formatPrice = (price: number) =>
    new Intl.NumberFormat('vi-VN').format(price) + '₫'

  return (
    <article className="group flex flex-col items-center text-center max-w-[380px] mx-auto w-full">
      <div className="relative overflow-hidden w-full aspect-square mb-4 bg-gray-50">
        <Link to={`/shop/${product.slug}`} className="block w-full h-full">
          <img
            src={product.images[0]}
            alt={product.name}
            width={600}
            height={600}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        </Link>

        {/* Add to cart button overlay */}
        <div className="absolute bottom-0 left-0 w-full p-4 translate-y-full opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          <button
            onClick={() => addItem(product.id, 1)}
            className="w-full py-3 text-xs font-bold uppercase tracking-widest transition-opacity hover:opacity-85"
            style={{ backgroundColor: BRAND_RED, color: '#fff' }}
          >
            Thêm Vào Giỏ
          </button>
        </div>

        {/* Badges */}
        {/*<div className="absolute top-3 left-3 flex flex-col gap-2">*/}
        {/*  {product.bestseller && (*/}
        {/*    <span className="bg-black text-white px-2 py-1 text-[10px] font-bold uppercase tracking-widest">*/}
        {/*      Bán Chạy*/}
        {/*    </span>*/}
        {/*  )}*/}
        {/*  {product.newArrival && !product.bestseller && (*/}
        {/*    <span className="bg-black text-white px-2 py-1 text-[10px] font-bold uppercase tracking-widest">*/}
        {/*      Mới*/}
        {/*    </span>*/}
        {/*  )}*/}
        {/*</div>*/}
      </div>

      <Link to={`/shop/${product.slug}`}>
        <h3 className="text-lg font-semibold text-gray-800 leading-tight transition-colors hover:text-black mb-1">
          {product.name}
        </h3>
      </Link>
      <p className="text-[13px] tracking-[0.1em] text-gray-500">{formatPrice(product.price)}</p>
    </article>
  )
}
