import { useState } from 'react'

type SidebarCategory = {
  icon: string
  name: string
  items: { name: string; stock: number; unit?: string }[]
}

const sidebarCategories: SidebarCategory[] = [
  {
    icon: '/assets/images/icons/dress.svg',
    name: 'Clothes',
    items: [
      { name: 'Shirt', stock: 300 },
      { name: 'Shorts & jeans', stock: 60 },
      { name: 'Jacket', stock: 50 },
      { name: 'Dress & frock', stock: 87 },
    ],
  },
  {
    icon: '/assets/images/icons/shoes.svg',
    name: 'Footwear',
    items: [
      { name: 'Sports', stock: 45 },
      { name: 'Formal', stock: 75 },
      { name: 'Casual', stock: 35 },
      { name: 'Safety Shoes', stock: 26 },
    ],
  },
  {
    icon: '/assets/images/icons/jewelry.svg',
    name: 'Jewelry',
    items: [
      { name: 'Earrings', stock: 46 },
      { name: 'Couple Rings', stock: 73 },
      { name: 'Necklace', stock: 61 },
    ],
  },
  {
    icon: '/assets/images/icons/perfume.svg',
    name: 'Perfume',
    items: [
      { name: 'Clothes Perfume', stock: 12, unit: 'pcs' },
      { name: 'Deodorant', stock: 60, unit: 'pcs' },
      { name: 'Jacket', stock: 50, unit: 'pcs' },
      { name: 'Dress & frock', stock: 87, unit: 'pcs' },
    ],
  },
  {
    icon: '/assets/images/icons/cosmetics.svg',
    name: 'Cosmetics',
    items: [
      { name: 'Shampoo', stock: 68 },
      { name: 'Sunscreen', stock: 46 },
      { name: 'Body Wash', stock: 79 },
      { name: 'Makeup Kit', stock: 23 },
    ],
  },
  {
    icon: '/assets/images/icons/glasses.svg',
    name: 'Glasses',
    items: [
      { name: 'Sunglasses', stock: 50 },
      { name: 'Lenses', stock: 48 },
    ],
  },
  {
    icon: '/assets/images/icons/bag.svg',
    name: 'Bags',
    items: [
      { name: 'Shopping Bag', stock: 62 },
      { name: 'Gym Backpack', stock: 35 },
      { name: 'Purse', stock: 80 },
      { name: 'Wallet', stock: 75 },
    ],
  },
]

const bestSellers = [
  {
    img: '/assets/images/products/1.jpg',
    name: 'baby fabric shoes',
    rating: 5,
    oldPrice: 5,
    price: 4,
  },
  {
    img: '/assets/images/products/2.jpg',
    name: "men's hoodies t-shirt",
    rating: 4.5,
    oldPrice: 17,
    price: 7,
  },
  {
    img: '/assets/images/products/3.jpg',
    name: "girls t-shirt",
    rating: 4.5,
    oldPrice: 5,
    price: 3,
  },
  {
    img: '/assets/images/products/4.jpg',
    name: 'woolen hat for men',
    rating: 5,
    oldPrice: 15,
    price: 12,
  },
]

function StarRating({ rating }: { rating: number }) {
  const stars = []
  for (let i = 1; i <= 5; i++) {
    if (i <= Math.floor(rating)) {
      stars.push(<ion-icon key={i} name="star" />)
    } else if (i - 0.5 <= rating) {
      stars.push(<ion-icon key={i} name="star-half-outline" />)
    } else {
      stars.push(<ion-icon key={i} name="star-outline" />)
    }
  }
  return <div className="showcase-rating">{stars}</div>
}

interface SidebarProps {
  isOpen: boolean
  onClose: () => void
}

export default function Sidebar({ isOpen, onClose }: SidebarProps) {
  const [openAccordion, setOpenAccordion] = useState<string | null>(null)

  const toggleAccordion = (name: string) => {
    setOpenAccordion((prev) => (prev === name ? null : name))
  }

  return (
    <div
      className={`sidebar has-scrollbar${isOpen ? ' active' : ''}`}
      data-mobile-menu
    >
      <div className="sidebar-category">
        <div className="sidebar-top">
          <h2 className="sidebar-title">Category</h2>
          <button
            className="sidebar-close-btn"
            onClick={onClose}
            aria-label="Close sidebar"
          >
            <ion-icon name="close-outline" />
          </button>
        </div>

        <ul className="sidebar-menu-category-list">
          {sidebarCategories.map((cat) => (
            <li key={cat.name} className="sidebar-menu-category">
              <button
                className="sidebar-accordion-menu"
                onClick={() => toggleAccordion(cat.name)}
                aria-expanded={openAccordion === cat.name}
              >
                <div className="menu-title-flex">
                  <img
                    src={cat.icon}
                    alt={cat.name}
                    width={20}
                    height={20}
                    className="menu-title-img"
                  />
                  <p className="menu-title">{cat.name}</p>
                </div>
                <div>
                  <ion-icon
                    name={
                      openAccordion === cat.name
                        ? 'remove-outline'
                        : 'add-outline'
                    }
                  />
                </div>
              </button>

              {openAccordion === cat.name && (
                <ul className="sidebar-submenu-category-list">
                  {cat.items.map((item) => (
                    <li key={item.name} className="sidebar-submenu-category">
                      <a href="#" className="sidebar-submenu-title">
                        <p className="product-name">{item.name}</p>
                        <data
                          value={item.stock}
                          className="stock"
                          title="Available Stock"
                        >
                          {item.stock}
                          {item.unit ? ` ${item.unit}` : ''}
                        </data>
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
      </div>

      {/* Best Sellers */}
      <div className="product-showcase">
        <h3 className="showcase-heading">best sellers</h3>
        <div className="showcase-wrapper">
          <div className="showcase-container">
            {bestSellers.map((p) => (
              <div key={p.name} className="showcase">
                <a href="#" className="showcase-img-box">
                  <img
                    src={p.img}
                    alt={p.name}
                    width={75}
                    height={75}
                    className="showcase-img"
                  />
                </a>
                <div className="showcase-content">
                  <a href="#">
                    <h4 className="showcase-title">{p.name}</h4>
                  </a>
                  <StarRating rating={p.rating} />
                  <div className="price-box">
                    <del>${p.oldPrice}.00</del>
                    <p className="price">${p.price}.00</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
