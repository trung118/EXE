
import { API_BASE } from '@/lib/config.ts'
import { generateSlug } from '@/lib/utils.ts'
import type { Product } from '@/data/products.ts'

// Maps a raw API response object → typed Product
export function mapApiProduct(p: any): Product {
    const base = {
        id: p.id,
        slug: p.name ? generateSlug(p.name) : p.id,
        name: p.name,
        category: p.category || p.categoryName || '',
        categoryIcon: '',
        price: p.price,
        stockQuantity: p.stockQuantity ?? 0,
        images: p.imageUrl ? [p.imageUrl] : [],
        description: p.description || '',
        productType: p.productType ?? 'CANDLE',  // fallback for existing data
    }

    if (base.productType === 'CANDLE') {
        return {
            ...base,
            productType: 'CANDLE',
            burnTime: p.burnTimeHours,
            weight: p.weightGrams,
            wickType: p.wickType || '',
            ingredient: p.ingredient || '',
            minRange: p.minRange || 0,
            maxRange: p.maxRange || 0,
            origin: p.origin || '',
            scent: p.scent || '',
            instructions: p.instructions || '',
            details: [p.wickType ? `Bấc: ${p.wickType}` : ''].filter(Boolean),
        }
    }

    // TEALIGHT and MATCH — only base fields
    return { ...base, productType: base.productType as 'TEALIGHT' | 'MATCH' }
}

export async function fetchAllProducts(): Promise<Product[]> {
    const res = await fetch(`${API_BASE}/api/products?size=100`)
    if (!res.ok) throw new Error(`Failed to fetch products: ${res.status}`)
    const data = await res.json()
    const items: any[] = data?.data?.content || []
    return items.map(mapApiProduct)
}

export async function fetchProductById(id: string): Promise<Product | null> {
    const res = await fetch(`${API_BASE}/api/products/${id}`)
    if (!res.ok) return null
    const data = await res.json()
    const p = data.data || data
    return p ? mapApiProduct(p) : null
}

export async function fetchProductBySlug(slug: string): Promise<Product | null> {
    // API doesn't support slug lookup, so fetch all and find
    const products = await fetchAllProducts()
    return products.find(p => p.slug === slug) ?? null
}

export async function fetchProductByIdOrSlug(idOrSlug: string): Promise<Product | null> {
    const isUUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(idOrSlug)
    return isUUID
        ? fetchProductById(idOrSlug)
        : fetchProductBySlug(idOrSlug)
}