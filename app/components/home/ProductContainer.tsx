import { useState } from 'react'
import Sidebar from './Sidebar'

type Badge = { text: string; angle?: boolean; color?: 'black' | 'pink' }

type ShowcaseItem = {
  img: string
  hoverImg?: string
  alt: string
  category: string
  title: string
  rating: number
  price: number
  oldPrice?: number
  badge?: Badge
  // for deal-of-day items
  desc?: string
  sold?: number
  available?: number
}

// ─── Data ────────────────────────────────────────────────────────────────────

const newArrivalsCol1: ShowcaseItem[] = [
  {
    img: '/assets/images/products/clothes-1.jpg',
    alt: 'relaxed short full sleeve t-shirt',
    category: 'Clothes',
    title: 'Relaxed Short full Sleeve T-Shirt',
    rating: 4,
    price: 45,
    oldPrice: 12,
  },
  {
    img: '/assets/images/products/clothes-2.jpg',
    alt: 'girls pink embro design top',
    category: 'Clothes',
    title: 'Girls pnk Embro design Top',
    rating: 4,
    price: 61,
    oldPrice: 9,
  },
  {
    img: '/assets/images/products/clothes-3.jpg',
    alt: 'black floral wrap midi skirt',
    category: 'Clothes',
    title: 'Black Floral Wrap Midi Skirt',
    rating: 4,
    price: 76,
    oldPrice: 25,
  },
  {
    img: '/assets/images/products/shirt-1.jpg',
    alt: 'pure garment dyed cotton shirt',
    category: 'Mens Fashion',
    title: 'Pure Garment Dyed Cotton Shirt',
    rating: 4,
    price: 68,
    oldPrice: 31,
  },
]

const newArrivalsCol2: ShowcaseItem[] = [
  {
    img: '/assets/images/products/jacket-5.jpg',
    alt: 'men yarn fleece full-zip jacket',
    category: 'Winter wear',
    title: 'MEN Yarn Fleece Full-Zip Jacket',
    rating: 4,
    price: 61,
    oldPrice: 11,
  },
  {
    img: '/assets/images/products/shirt-2.jpg',
    alt: 'casual men striped t-shirt',
    category: 'Mens Fashion',
    title: 'Casual Men Striped T-Shirt',
    rating: 5,
    price: 52,
    oldPrice: 21,
  },
  {
    img: '/assets/images/products/clothes-4.jpg',
    alt: 'women knit ruffle collar cardigan',
    category: 'Women Fashion',
    title: 'Women Knit Ruffle Collar Cardigan',
    rating: 3,
    price: 35,
    oldPrice: 12,
  },
  {
    img: '/assets/images/products/jacket-6.jpg',
    alt: "men's quilted blouson jacket",
    category: 'Winter wear',
    title: "MEN's Quilted Blouson Jacket",
    rating: 4,
    price: 55,
    oldPrice: 31,
  },
]

const trendingCol1: ShowcaseItem[] = [
  {
    img: '/assets/images/products/belt.jpg',
    alt: 'Men Wearing Formal Belt',
    category: 'accessories',
    title: 'Men Wearing Formal Belt',
    rating: 4,
    price: 20,
    oldPrice: 30,
  },
  {
    img: '/assets/images/products/jewellery-2.jpg',
    alt: 'Simple Round Pendent Chain',
    category: 'jewelry',
    title: 'Simple Round Pendent Chain',
    rating: 5,
    price: 30,
    oldPrice: 40,
  },
  {
    img: '/assets/images/products/perfume.jpg',
    alt: 'Mens Perfume In Yellow Bottle',
    category: 'perfume',
    title: 'Mens Perfume In Yellow Bottle',
    rating: 4,
    price: 40,
    oldPrice: 60,
  },
  {
    img: '/assets/images/products/shoe-3.jpg',
    alt: 'Running & Training shoes',
    category: 'sports',
    title: 'Running & Training shoes',
    rating: 4,
    price: 70,
    oldPrice: 80,
  },
]

const trendingCol2: ShowcaseItem[] = [
  {
    img: '/assets/images/products/jacket-3.jpg',
    alt: "Women's Full-Zip Sherpa Fleece Jacket",
    category: 'winter wear',
    title: "Women's Full-Zip Sherpa Fleece Jacket",
    rating: 4,
    price: 45,
    oldPrice: 55,
  },
  {
    img: '/assets/images/products/jewellery-3.jpg',
    alt: 'Rose Gold Stainless Steel Ring',
    category: 'jewelry',
    title: 'Rose Gold Stainless Steel Ring',
    rating: 5,
    price: 90,
    oldPrice: 120,
  },
  {
    img: '/assets/images/products/shampoo.jpg',
    alt: 'Lavender Essential Shampoo',
    category: 'body care',
    title: 'Lavender Essential Shampoo',
    rating: 4,
    price: 15,
    oldPrice: 23,
  },
  {
    img: '/assets/images/products/jacket-4.jpg',
    alt: 'Mens Winter Leathers Jackets',
    category: 'jacket',
    title: 'Mens Winter Leathers Jackets',
    rating: 4,
    price: 52,
    oldPrice: 61,
  },
]

const dealOfDayItems: ShowcaseItem[] = [
  {
    img: '/assets/images/products/shampoo.jpg',
    alt: 'shampoo, conditioner & facewash packs',
    category: 'body care',
    title: 'shampoo, conditioner & facewash packs',
    rating: 3,
    price: 150,
    oldPrice: 200,
    desc: 'Lorem ipsum dolor sit amet consectetur Lorem ipsum dolor dolor sit amet consectetur Lorem ipsum dolor',
    sold: 20,
    available: 40,
  },
  {
    img: '/assets/images/products/jewellery-1.jpg',
    alt: 'Rose Gold diamonds Earring',
    category: 'jewelry',
    title: 'Rose Gold diamonds Earring',
    rating: 3,
    price: 1990,
    oldPrice: 2000,
    desc: 'Lorem ipsum dolor sit amet consectetur Lorem ipsum dolor dolor sit amet consectetur Lorem ipsum dolor',
    sold: 15,
    available: 40,
  },
]

const newProductsGrid: ShowcaseItem[] = [
  {
    img: '/assets/images/products/jacket-3.jpg',
    hoverImg: '/assets/images/products/jacket-4.jpg',
    alt: 'Mens Winter Leathers Jackets',
    category: 'jacket',
    title: 'Mens Winter Leathers Jackets',
    rating: 3,
    price: 48,
    oldPrice: 75,
    badge: { text: '15%' },
  },
  {
    img: '/assets/images/products/shirt-1.jpg',
    hoverImg: '/assets/images/products/shirt-2.jpg',
    alt: 'Pure Garment Dyed Cotton Shirt',
    category: 'shirt',
    title: 'Pure Garment Dyed Cotton Shirt',
    rating: 3,
    price: 45,
    oldPrice: 56,
    badge: { text: 'sale', angle: true, color: 'black' },
  },
  {
    img: '/assets/images/products/jacket-5.jpg',
    hoverImg: '/assets/images/products/jacket-6.jpg',
    alt: 'MEN Yarn Fleece Full-Zip Jacket',
    category: 'Jacket',
    title: 'MEN Yarn Fleece Full-Zip Jacket',
    rating: 3,
    price: 58,
    oldPrice: 65,
  },
  {
    img: '/assets/images/products/clothes-3.jpg',
    hoverImg: '/assets/images/products/clothes-4.jpg',
    alt: 'Black Floral Wrap Midi Skirt',
    category: 'skirt',
    title: 'Black Floral Wrap Midi Skirt',
    rating: 5,
    price: 25,
    oldPrice: 35,
    badge: { text: 'new', angle: true, color: 'pink' },
  },
  {
    img: '/assets/images/products/shoe-2.jpg',
    hoverImg: '/assets/images/products/shoe-2_1.jpg',
    alt: "Casual Men's Brown shoes",
    category: 'casual',
    title: "Casual Men's Brown shoes",
    rating: 5,
    price: 99,
    oldPrice: 105,
  },
  {
    img: '/assets/images/products/watch-3.jpg',
    hoverImg: '/assets/images/products/watch-4.jpg',
    alt: 'Pocket Watch Leather Pouch',
    category: 'watches',
    title: 'Pocket Watch Leather Pouch',
    rating: 3,
    price: 150,
    oldPrice: 170,
    badge: { text: 'sale', angle: true, color: 'black' },
  },
  {
    img: '/assets/images/products/watch-1.jpg',
    hoverImg: '/assets/images/products/watch-2.jpg',
    alt: 'Smart watche Vital Plus',
    category: 'watches',
    title: 'Smart watche Vital Plus',
    rating: 4,
    price: 100,
    oldPrice: 120,
  },
  {
    img: '/assets/images/products/party-wear-1.jpg',
    hoverImg: '/assets/images/products/party-wear-2.jpg',
    alt: 'Womens Party Wear Shoes',
    category: 'party wear',
    title: 'Womens Party Wear Shoes',
    rating: 3,
    price: 25,
    oldPrice: 30,
    badge: { text: 'sale', angle: true, color: 'black' },
  },
  {
    img: '/assets/images/products/jacket-1.jpg',
    hoverImg: '/assets/images/products/jacket-2.jpg',
    alt: 'Mens Winter Leathers Jackets',
    category: 'jacket',
    title: 'Mens Winter Leathers Jackets',
    rating: 4,
    price: 32,
    oldPrice: 45,
  },
  {
    img: '/assets/images/products/sports-2.jpg',
    hoverImg: '/assets/images/products/sports-4.jpg',
    alt: 'Trekking & Running Shoes - black',
    category: 'sports',
    title: 'Trekking & Running Shoes - black',
    rating: 3,
    price: 58,
    oldPrice: 64,
    badge: { text: 'sale', angle: true, color: 'black' },
  },
  {
    img: '/assets/images/products/shoe-1.jpg',
    hoverImg: '/assets/images/products/shoe-1_1.jpg',
    alt: "Men's Leather Formal Wear shoes",
    category: 'sports',
    title: "Men's Leather Formal Wear shoes",
    rating: 4,
    price: 75,
    oldPrice: 85,
  },
]

// ─── Helpers ─────────────────────────────────────────────────────────────────

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="showcase-rating">
      {Array.from({ length: 5 }, (_, i) => {
        const pos = i + 1
        if (pos <= Math.floor(rating)) return <ion-icon key={i} name="star" />
        if (pos - 0.5 <= rating)
          return <ion-icon key={i} name="star-half-outline" />
        return <ion-icon key={i} name="star-outline" />
      })}
    </div>
  )
}

const countdownUnits = [
  { n: '360', l: 'Days' },
  { n: '24', l: 'Hours' },
  { n: '59', l: 'Min' },
  { n: '00', l: 'Sec' },
]

// ─── Sub-components ──────────────────────────────────────────────────────────

function MiniShowcase({ item }: { item: ShowcaseItem }) {
  return (
    <div className="showcase">
      <a href="#" className="showcase-img-box">
        <img
          src={item.img}
          alt={item.alt}
          width={70}
          className="showcase-img"
        />
      </a>
      <div className="showcase-content">
        <a href="#">
          <h4 className="showcase-title">{item.title}</h4>
        </a>
        <a href="#" className="showcase-category">
          {item.category}
        </a>
        <div className="price-box">
          <p className="price">${item.price}.00</p>
          {item.oldPrice && <del>${item.oldPrice}.00</del>}
        </div>
      </div>
    </div>
  )
}

function DealCard({ item }: { item: ShowcaseItem }) {
  return (
    <div className="showcase-container">
      <div className="showcase">
        <div className="showcase-banner">
          <img src={item.img} alt={item.alt} className="showcase-img" />
        </div>

        <div className="showcase-content">
          <StarRating rating={item.rating} />

          <a href="#">
            <h3 className="showcase-title">{item.title}</h3>
          </a>

          {item.desc && <p className="showcase-desc">{item.desc}</p>}

          <div className="price-box">
            <p className="price">${item.price}.00</p>
            {item.oldPrice && <del>${item.oldPrice}.00</del>}
          </div>

          <button className="add-cart-btn">add to cart</button>

          {item.sold !== undefined && item.available !== undefined && (
            <div className="showcase-status">
              <div className="wrapper">
                <p>
                  already sold: <b>{item.sold}</b>
                </p>
                <p>
                  available: <b>{item.available}</b>
                </p>
              </div>
              <div className="showcase-status-bar" />
            </div>
          )}

          <div className="countdown-box">
            <p className="countdown-desc">Hurry Up! Offer ends in:</p>
            <div className="countdown">
              {countdownUnits.map((u) => (
                <div key={u.l} className="countdown-content">
                  <p className="display-number">{u.n}</p>
                  <p className="display-text">{u.l}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function GridCard({ item }: { item: ShowcaseItem }) {
  const badgeClass = item.badge
    ? [
        'showcase-badge',
        item.badge.angle ? 'angle' : '',
        item.badge.color ?? '',
      ]
        .filter(Boolean)
        .join(' ')
    : ''

  return (
    <div className="showcase">
      <div className="showcase-banner">
        <img
          src={item.img}
          alt={item.alt}
          className="product-img default"
          width={300}
        />
        {item.hoverImg && (
          <img
            src={item.hoverImg}
            alt={item.alt}
            className="product-img hover"
            width={300}
          />
        )}

        {item.badge && <p className={badgeClass}>{item.badge.text}</p>}

        <div className="showcase-actions">
          <button className="btn-action">
            <ion-icon name="heart-outline" />
          </button>
          <button className="btn-action">
            <ion-icon name="eye-outline" />
          </button>
          <button className="btn-action">
            <ion-icon name="repeat-outline" />
          </button>
          <button className="btn-action">
            <ion-icon name="bag-add-outline" />
          </button>
        </div>
      </div>

      <div className="showcase-content">
        <a href="#" className="showcase-category">
          {item.category}
        </a>
        <h3>
          <a href="#" className="showcase-title">
            {item.title}
          </a>
        </h3>
        <StarRating rating={item.rating} />
        <div className="price-box">
          <p className="price">${item.price}.00</p>
          {item.oldPrice && <del>${item.oldPrice}.00</del>}
        </div>
      </div>
    </div>
  )
}

// ─── Main component ───────────────────────────────────────────────────────────

export default function ProductContainer() {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <div className="product-container">
      <div className="container">
        {/* Sidebar */}
        <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

        <div className="product-box">
          {/* ── product-minimal: New Arrivals / Trending / Top Rated ── */}
          <div className="product-minimal">
            <div className="product-showcase">
              <h2 className="title">New Arrivals</h2>
              <div className="showcase-wrapper has-scrollbar">
                <div className="showcase-container">
                  {newArrivalsCol1.map((item) => (
                    <MiniShowcase key={item.title} item={item} />
                  ))}
                </div>
                <div className="showcase-container">
                  {newArrivalsCol2.map((item) => (
                    <MiniShowcase key={item.title} item={item} />
                  ))}
                </div>
              </div>
            </div>

            <div className="product-showcase">
              <h2 className="title">Trending</h2>
              <div className="showcase-wrapper has-scrollbar">
                <div className="showcase-container">
                  {trendingCol1.map((item) => (
                    <MiniShowcase key={item.title} item={item} />
                  ))}
                </div>
                <div className="showcase-container">
                  {trendingCol2.map((item) => (
                    <MiniShowcase key={item.title} item={item} />
                  ))}
                </div>
              </div>
            </div>

            <div className="product-showcase">
              <h2 className="title">Top Rated</h2>
              <div className="showcase-wrapper has-scrollbar">
                <div className="showcase-container">
                  {newArrivalsCol1.map((item) => (
                    <MiniShowcase key={`top-${item.title}`} item={item} />
                  ))}
                </div>
                <div className="showcase-container">
                  {newArrivalsCol2.map((item) => (
                    <MiniShowcase key={`top2-${item.title}`} item={item} />
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* ── product-featured: Deal of the Day ── */}
          <div className="product-featured">
            <h2 className="title">Deal of the day</h2>
            <div className="showcase-wrapper has-scrollbar">
              {dealOfDayItems.map((item) => (
                <DealCard key={item.title} item={item} />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ── product-main: New Products (CSS Grid) ── */}
      <div className="container">
        <div className="product-main">
          <h2 className="title">New Products</h2>
          <div className="product-grid">
            {newProductsGrid.map((item) => (
              <GridCard key={item.title} item={item} />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
