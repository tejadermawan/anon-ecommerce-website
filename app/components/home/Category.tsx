const categories = [
  { icon: '/assets/images/icons/dress.svg', name: 'Dress & frock', count: 53 },
  { icon: '/assets/images/icons/coat.svg', name: 'Winter wear', count: 58 },
  { icon: '/assets/images/icons/glasses.svg', name: 'Glasses & lens', count: 68 },
  { icon: '/assets/images/icons/shorts.svg', name: 'Shorts & jeans', count: 84 },
  { icon: '/assets/images/icons/tee.svg', name: 'T-shirts', count: 35 },
  { icon: '/assets/images/icons/jacket.svg', name: 'Jacket', count: 16 },
  { icon: '/assets/images/icons/watch.svg', name: 'Watch', count: 27 },
  { icon: '/assets/images/icons/hat.svg', name: 'Hat & caps', count: 39 },
]

export default function Category() {
  return (
    <div className="category">
      <div className="container">
        <div className="category-item-container has-scrollbar">
          {categories.map((cat) => (
            <div key={cat.name} className="category-item">
              <div className="category-img-box">
                <img src={cat.icon} alt={cat.name} width={30} />
              </div>
              <div className="category-content-box">
                <div className="category-content-flex">
                  <h3 className="category-item-title">{cat.name}</h3>
                  <p className="category-item-amount">({cat.count})</p>
                </div>
                <a href="#" className="category-btn">
                  Show all
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
