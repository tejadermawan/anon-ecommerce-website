import { useState } from 'react'

const desktopCategories = [
  { title: 'Home', href: '/' },
  {
    title: 'Categories',
    panel: [
      {
        heading: "Electronics",
        items: ['Desktop', 'Laptop', 'Camera', 'Tablet', 'Headphone'],
        img: '/assets/images/electronics-banner-1.jpg',
        imgAlt: 'headphone collection',
      },
      {
        heading: "Men's",
        items: ['Formal', 'Casual', 'Sports', 'Jacket', 'Sunglasses'],
        img: '/assets/images/mens-banner.jpg',
        imgAlt: "men's fashion",
      },
      {
        heading: "Women's",
        items: ['Formal', 'Casual', 'Perfume', 'Cosmetics', 'Bags'],
        img: '/assets/images/womens-banner.jpg',
        imgAlt: "women's fashion",
      },
      {
        heading: 'Electronics',
        items: ['Smart Watch', 'Smart TV', 'Keyboard', 'Mouse', 'Microphone'],
        img: '/assets/images/electronics-banner-2.jpg',
        imgAlt: 'mouse collection',
      },
    ],
  },
  {
    title: "Men's",
    items: ['Shirt', 'Shorts & Jeans', 'Safety Shoes', 'Wallet'],
  },
  {
    title: "Women's",
    items: ['Dress & Frock', 'Earrings', 'Necklace', 'Makeup Kit'],
  },
  {
    title: 'Jewelry',
    items: ['Earrings', 'Couple Rings', 'Necklace', 'Bracelets'],
  },
  {
    title: 'Perfume',
    items: [
      'Clothes Perfume',
      'Deodorant',
      'Flower Fragrance',
      'Air Freshener',
    ],
  },
  { title: 'Blog', href: '#' },
  { title: 'Hot Offers', href: '#' },
]

const mobileMenuCategories = [
  { title: 'Home' },
  {
    title: "Men's",
    items: ['Shirt', 'Shorts & Jeans', 'Safety Shoes', 'Wallet'],
  },
  {
    title: "Women's",
    items: ['Dress & Frock', 'Earrings', 'Necklace', 'Makeup Kit'],
  },
  {
    title: 'Jewelry',
    items: ['Earrings', 'Couple Rings', 'Necklace', 'Bracelets'],
  },
  {
    title: 'Perfume',
    items: [
      'Clothes Perfume',
      'Deodorant',
      'Flower Fragrance',
      'Air Freshener',
    ],
  },
  { title: 'Blog' },
  { title: 'Hot Offers' },
]

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [openAccordion, setOpenAccordion] = useState<string | null>(null)

  const toggleAccordion = (title: string) => {
    setOpenAccordion((prev) => (prev === title ? null : title))
  }

  return (
    <header>
      {/* Header Top */}
      <div className="header-top">
        <div className="container">
          <ul className="header-social-container">
            {['logo-facebook', 'logo-twitter', 'logo-instagram', 'logo-linkedin'].map(
              (icon) => (
                <li key={icon}>
                  <a href="#" className="social-link">
                    <ion-icon name={icon} />
                  </a>
                </li>
              ),
            )}
          </ul>

          <div className="header-alert-news">
            <p>
              <b>Free Shipping</b> This Week Order Over - $55
            </p>
          </div>

          <div className="header-top-actions">
            <select name="currency">
              <option value="usd">USD $</option>
              <option value="eur">EUR €</option>
            </select>
            <select name="language">
              <option value="en-US">English</option>
              <option value="es-ES">Español</option>
              <option value="fr">Français</option>
            </select>
          </div>
        </div>
      </div>

      {/* Header Main */}
      <div className="header-main">
        <div className="container">
          <a href="/" className="header-logo">
            <img
              src="/assets/images/logo/logo.svg"
              alt="Anon's logo"
              width={120}
              height={36}
            />
          </a>

          <div className="header-search-container">
            <input
              type="search"
              name="search"
              className="search-field"
              placeholder="Enter your product name..."
            />
            <button className="search-btn">
              <ion-icon name="search-outline" />
            </button>
          </div>

          <div className="header-user-actions">
            <button className="action-btn">
              <ion-icon name="person-outline" />
            </button>
            <button className="action-btn">
              <ion-icon name="heart-outline" />
              <span className="count">0</span>
            </button>
            <button className="action-btn">
              <ion-icon name="bag-handle-outline" />
              <span className="count">0</span>
            </button>
          </div>
        </div>
      </div>

      {/* Desktop Navigation */}
      <nav className="desktop-navigation-menu">
        <div className="container">
          <ul className="desktop-menu-category-list">
            {desktopCategories.map((cat) => (
              <li key={cat.title} className="menu-category">
                <a href={cat.href ?? '#'} className="menu-title">
                  {cat.title}
                </a>

                {/* Dropdown panel (Categories) */}
                {'panel' in cat && cat.panel && (
                  <div className="dropdown-panel">
                    {cat.panel.map((col) => (
                      <ul key={col.heading} className="dropdown-panel-list">
                        <li className="menu-title">
                          <a href="#">{col.heading}</a>
                        </li>
                        {col.items.map((item) => (
                          <li key={item} className="panel-list-item">
                            <a href="#">{item}</a>
                          </li>
                        ))}
                        <li className="panel-list-item">
                          <a href="#">
                            <img
                              src={col.img}
                              alt={col.imgAlt}
                              width={250}
                              height={119}
                            />
                          </a>
                        </li>
                      </ul>
                    ))}
                  </div>
                )}

                {/* Simple dropdown (Men's, Women's, etc.) */}
                {'items' in cat && cat.items && (
                  <ul className="dropdown-list">
                    {cat.items.map((item) => (
                      <li key={item} className="dropdown-item">
                        <a href="#">{item}</a>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </div>
      </nav>

      {/* Mobile Bottom Navigation */}
      <div className="mobile-bottom-navigation">
        <button
          className="action-btn"
          onClick={() => setMobileOpen(true)}
          aria-label="Open menu"
        >
          <ion-icon name="menu-outline" />
        </button>
        <button className="action-btn">
          <ion-icon name="bag-handle-outline" />
          <span className="count">0</span>
        </button>
        <button className="action-btn">
          <ion-icon name="home-outline" />
        </button>
        <button className="action-btn">
          <ion-icon name="heart-outline" />
          <span className="count">0</span>
        </button>
        <button
          className="action-btn"
          onClick={() => setMobileOpen(true)}
          aria-label="Open categories"
        >
          <ion-icon name="grid-outline" />
        </button>
      </div>

      {/* Overlay for mobile */}
      {mobileOpen && (
        <div
          className="overlay active"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Mobile Navigation Menu */}
      <nav
        className={`mobile-navigation-menu has-scrollbar${mobileOpen ? ' active' : ''}`}
        data-mobile-menu
      >
        <div className="menu-top">
          <h2 className="menu-title">Menu</h2>
          <button
            className="menu-close-btn"
            onClick={() => setMobileOpen(false)}
            aria-label="Close menu"
          >
            <ion-icon name="close-outline" />
          </button>
        </div>

        <ul className="mobile-menu-category-list">
          {mobileMenuCategories.map((cat) => (
            <li key={cat.title} className="menu-category">
              {'items' in cat && cat.items ? (
                <>
                  <button
                    className="accordion-menu"
                    onClick={() => toggleAccordion(cat.title)}
                    aria-expanded={openAccordion === cat.title}
                  >
                    <p className="menu-title">{cat.title}</p>
                    <div>
                      <ion-icon
                        name={
                          openAccordion === cat.title
                            ? 'remove-outline'
                            : 'add-outline'
                        }
                      />
                    </div>
                  </button>
                  {openAccordion === cat.title && (
                    <ul className="submenu-category-list">
                      {cat.items.map((item) => (
                        <li key={item} className="submenu-category">
                          <a href="#" className="submenu-title">
                            {item}
                          </a>
                        </li>
                      ))}
                    </ul>
                  )}
                </>
              ) : (
                <a href="#" className="menu-title">
                  {cat.title}
                </a>
              )}
            </li>
          ))}
        </ul>

        <div className="menu-bottom">
          <ul className="menu-category-list">
            {[
              {
                title: 'Language',
                items: ['English', 'Español', 'French'],
              },
              { title: 'Currency', items: ['USD $', 'EUR €'] },
            ].map((cat) => (
              <li key={cat.title} className="menu-category">
                <button
                  className="accordion-menu"
                  onClick={() => toggleAccordion(`bottom-${cat.title}`)}
                >
                  <p className="menu-title">{cat.title}</p>
                  <ion-icon name="caret-back-outline" class="caret-back" />
                </button>
                {openAccordion === `bottom-${cat.title}` && (
                  <ul className="submenu-category-list">
                    {cat.items.map((item) => (
                      <li key={item} className="submenu-category">
                        <a href="#" className="submenu-title">
                          {item}
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>

          <ul className="menu-social-container">
            {[
              'logo-facebook',
              'logo-twitter',
              'logo-instagram',
              'logo-linkedin',
            ].map((icon) => (
              <li key={icon}>
                <a href="#" className="social-link">
                  <ion-icon name={icon} />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </header>
  )
}
