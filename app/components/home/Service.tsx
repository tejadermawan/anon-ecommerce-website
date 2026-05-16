const services = [
  {
    icon: 'boat-outline',
    title: 'Worldwide Delivery',
    desc: 'For Order Over $100',
  },
  {
    icon: 'rocket-outline',
    title: 'Next Day delivery',
    desc: 'UK Orders Only',
  },
  {
    icon: 'call-outline',
    title: 'Best Online Support',
    desc: 'Hours: 8AM - 11PM',
  },
  {
    icon: 'arrow-undo-outline',
    title: 'Return Policy',
    desc: 'Easy & Free Return',
  },
  {
    icon: 'ticket-outline',
    title: '30% money back',
    desc: 'For Order Over $100',
  },
]

export default function Service() {
  return (
    <div className="service">
      <h2 className="title">Our Services</h2>
      <div className="service-container">
        {services.map((s) => (
          <a key={s.title} href="#" className="service-item">
            <div className="service-icon">
              <ion-icon name={s.icon} />
            </div>
            <div className="service-content">
              <h3 className="service-title">{s.title}</h3>
              <p className="service-desc">{s.desc}</p>
            </div>
          </a>
        ))}
      </div>
    </div>
  )
}
