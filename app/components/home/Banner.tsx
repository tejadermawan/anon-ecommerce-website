const banners = [
  {
    img: '/assets/images/banner-1.jpg',
    alt: "women's latest fashion sale",
    subtitle: 'Trending item',
    title: "Women's latest fashion sale",
    price: 20,
  },
  {
    img: '/assets/images/banner-2.jpg',
    alt: 'modern sunglasses',
    subtitle: 'Trending accessories',
    title: 'Modern sunglasses',
    price: 15,
  },
  {
    img: '/assets/images/banner-3.jpg',
    alt: 'new fashion summer sale',
    subtitle: 'Sale Offer',
    title: 'New fashion summer sale',
    price: 29.99,
  },
]

export default function Banner() {
  return (
    <div className="banner">
      <div className="container">
        <div className="slider-container has-scrollbar">
          {banners.map((banner) => (
            <div key={banner.title} className="slider-item">
              <img
                src={banner.img}
                alt={banner.alt}
                className="banner-img"
              />
              <div className="banner-content">
                <p className="banner-subtitle">{banner.subtitle}</p>
                <h2 className="banner-title">{banner.title}</h2>
                <p className="banner-text">
                  starting at &dollar;{' '}
                  <b>{banner.price % 1 === 0 ? banner.price : banner.price.toFixed(2)}</b>
                </p>
                <a href="#" className="banner-btn">
                  Shop now
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
