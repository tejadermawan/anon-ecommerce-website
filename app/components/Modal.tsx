import { useState } from 'react'

export default function Modal() {
  const [closed, setClosed] = useState(false)

  if (closed) return null

  return (
    <div className={`modal ${closed ? 'closed' : ''}`} data-modal>
      <div className="modal-close-overlay" onClick={() => setClosed(true)} />

      <div className="modal-content">
        <button
          className="modal-close-btn"
          onClick={() => setClosed(true)}
          aria-label="Close modal"
        >
          <ion-icon name="close-outline" />
        </button>

        <div className="newsletter-img">
          <img
            src="/assets/images/newsletter.png"
            alt="subscribe newsletter"
            width={400}
            height={400}
          />
        </div>

        <div className="newsletter">
          <form action="#" onSubmit={(e) => e.preventDefault()}>
            <div className="newsletter-header">
              <h3 className="newsletter-title">Subscribe Newsletter.</h3>
              <p className="newsletter-desc">
                Subscribe the <b>Anon</b> to get latest products and discount
                update.
              </p>
            </div>

            <input
              type="email"
              name="email"
              className="email-field"
              placeholder="Email Address"
              required
            />

            <button type="submit" className="btn-newsletter">
              Subscribe
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}
