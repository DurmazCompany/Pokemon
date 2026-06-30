export interface Product {
  id: string
  name: string
  slug: string
  brand: 'pokemon' | 'one-piece' | 'yugioh' | 'magic' | 'sports'
  categoryType: 'single' | 'booster-pack' | 'etb' | 'sealed' | 'graded' | 'bundle'
  setName?: string
  cardNumber?: string
  language: 'TR' | 'EN' | 'JP' | 'CN' | 'KR'
  condition: 'new' | 'nm' | 'lp' | 'mp' | 'hp'
  rarity?: string
  isGraded: boolean
  gradeCompany?: 'PSA' | 'PGA' | 'BGS'
  gradeScore?: string
  price: number
  comparePrice?: number
  stock: number
  lowStockThreshold: number
  image: string          // tek ana görsel URL
  isFeatured: boolean
  isNewArrival: boolean
  isActive: boolean
  tags: string[]
  createdAt: string
}

export interface Category {
  id: string
  name: string
  slug: string
  icon: string
  description: string
  productCount: number
  color: string
}

export interface CartItem {
  product: Product
  quantity: number
}

export interface Order {
  id: string
  orderNumber: string
  customerName: string
  customerEmail: string
  status: 'pending' | 'paid' | 'processing' | 'shipped' | 'delivered' | 'cancelled'
  total: number
  itemCount: number
  items: { name: string; qty: number; price: number }[]
  city: string
  shippingAddress?: string
  createdAt: string
}
