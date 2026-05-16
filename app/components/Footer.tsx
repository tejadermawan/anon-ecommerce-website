export default function Footer() {
  return (
    <footer>
      <div className="footer-nav">
        <div className="container">
          <ul className="footer-nav-list">
            <li className="footer-nav-item">
              <h2 className="nav-title">Popular Categories</h2>
            </li>
            {['Fashion', 'Electronic', 'Cosmetic', 'Health', 'Watches'].map(
              (cat) => (
                <li key={cat} className="footer-nav-item">
                  <a href="#" className="footer-nav-link">
                    {cat}
                  </a>
                </li>
              ),
            )}
          </ul>

          <ul className="footer-nav-list">
            <li className="footer-nav-item">
              <h2 className="nav-title">Products</h2>
            </li>
            {[
              'Prices drop',
              'New products',
              'Best sales',
              'Contact us',
              'Sitemap',
            ].map((item) => (
              <li key={item} className="footer-nav-item">
                <a href="#" className="footer-nav-link">
                  {item}
                </a>
              </li>
            ))}
          </ul>

          <ul className="footer-nav-list">
            <li className="footer-nav-item">
              <h2 className="nav-title">Our Company</h2>
            </li>
            {[
              'Delivery',
              'Legal Notice',
              'Terms and conditions',
              'About us',
              'Secure payment',
            ].map((item) => (
              <li key={item} className="footer-nav-item">
                <a href="#" className="footer-nav-link">
                  {item}
                </a>
              </li>
            ))}
          </ul>

          <ul className="footer-nav-list">
            <li className="footer-nav-item">
              <h2 className="nav-title">Services</h2>
            </li>
            {[
              'Prices drop',
              'New products',
              'Best sales',
              'Contact us',
              'Sitemap',
            ].map((item) => (
              <li key={item} className="footer-nav-item">
                <a href="#" className="footer-nav-link">
                  {item}
                </a>
              </li>
            ))}
          </ul>

          <ul className="footer-nav-list">
            <li className="footer-nav-item">
              <h2 className="nav-title">Contact</h2>
            </li>
            <li className="footer-nav-item flex">
              <div className="icon-box">
                <ion-icon name="location-outline" />
              </div>
              <address className="content">
                419 State 414 Rte Beaver Dams, New York(NY), 14812, USA
              </address>
            </li>
            <li className="footer-nav-item flex">
              <div className="icon-box">
                <ion-icon name="call-outline" />
              </div>
              <a href="tel:+6079368058" className="footer-nav-link">
                (607) 936-8058
              </a>
            </li>
            <li className="footer-nav-item flex">
              <div className="icon-box">
                <ion-icon name="mail-outline" />
              </div>
              <a href="mailto:example@gmail.com" className="footer-nav-link">
                example@gmail.com
              </a>
            </li>
          </ul>

          <ul className="footer-nav-list">
            <li className="footer-nav-item">
              <h2 className="nav-title">Follow Us</h2>
            </li>
            <li>
              <ul className="social-link">
                {[
                  'logo-facebook',
                  'logo-twitter',
                  'logo-linkedin',
                  'logo-instagram',
                ].map((icon) => (
                  <li key={icon} className="footer-nav-item">
                    <a href="#" className="footer-nav-link">
                      <ion-icon name={icon} />
                    </a>
                  </li>
                ))}
              </ul>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container">
          <img
            src="/assets/images/payment.png"
            alt="payment method"
            className="payment-img"
          />
          <p className="copyright">
            Copyright &copy; <a href="#">Anon</a> all rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
