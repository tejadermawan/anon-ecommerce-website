const posts = [
  {
    img: '/assets/images/blog-1.jpg',
    alt: 'Clothes Retail KPIs 2021 Guide for Clothes Executives',
    category: 'Fashion',
    title: 'Clothes Retail KPIs 2021 Guide for Clothes Executives.',
    author: 'Mr Admin',
    date: '2022-04-06',
    dateLabel: 'Apr 06, 2022',
  },
  {
    img: '/assets/images/blog-2.jpg',
    alt: 'Curbside fashion Trends: How to Win the Pickup Battle.',
    category: 'Clothes',
    title: 'Curbside fashion Trends: How to Win the Pickup Battle.',
    author: 'Mr Robin',
    date: '2022-01-18',
    dateLabel: 'Jan 18, 2022',
  },
  {
    img: '/assets/images/blog-3.jpg',
    alt: 'EBT vendors: Claim Your Share of SNAP Online Revenue.',
    category: 'Shoes',
    title: 'EBT vendors: Claim Your Share of SNAP Online Revenue.',
    author: 'Mr Selsa',
    date: '2022-02-10',
    dateLabel: 'Feb 10, 2022',
  },
  {
    img: '/assets/images/blog-4.jpg',
    alt: "TechCrunch's gift guide is live!",
    category: 'Electronics',
    title: "TechCrunch's gift guide is live!",
    author: 'Mr Jhon',
    date: '2022-03-15',
    dateLabel: 'Mar 15, 2022',
  },
]

export default function Blog() {
  return (
    <div className="blog">
      <div className="container">
        <div className="blog-container has-scrollbar">
          {posts.map((post) => (
            <div key={post.title} className="blog-card">
              <a href="#">
                <img
                  src={post.img}
                  alt={post.alt}
                  width={300}
                  className="blog-banner"
                />
              </a>
              <div className="blog-content">
                <a href="#" className="blog-category">
                  {post.category}
                </a>
                <h3>
                  <a href="#" className="blog-title">
                    {post.title}
                  </a>
                </h3>
                <p className="blog-meta">
                  By <cite>{post.author}</cite> /{' '}
                  <time dateTime={post.date}>{post.dateLabel}</time>
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
