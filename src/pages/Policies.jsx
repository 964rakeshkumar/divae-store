export default function Policies() {
  return (
    <div className="page">
      <div className="wrap">
        <p className="eyebrow">Policies</p>
        <h1>How we care for your order</h1>
        <p className="lede">
          These pages will hold the full details once they are confirmed. Until then, each section
          is marked clearly.
        </p>

        <nav className="policy-nav" aria-label="Policy sections">
          <a className="chip" href="#shipping">
            Shipping
          </a>
          <a className="chip" href="#returns">
            Returns
          </a>
          <a className="chip" href="#privacy">
            Privacy
          </a>
          <a className="chip" href="#terms">
            Terms
          </a>
        </nav>

        <section className="policy-section" id="shipping">
          <h2>Shipping</h2>
          <p>[Shipping regions — to be confirmed]</p>
          <p>[Delivery timeframes — to be confirmed]</p>
          <p>[Shipping fees — to be confirmed]</p>
          <p>
            Orders will be prepared with care. Tracking details will be shared once a carrier is
            chosen.
          </p>
        </section>

        <section className="policy-section" id="returns">
          <h2>Returns</h2>
          <p>[Return window — to be confirmed]</p>
          <p>[Return conditions — to be confirmed]</p>
          <p>[Refund timing — to be confirmed]</p>
          <p>
            If something is not right, write to us at <span className="placeholder">[Contact email]</span>.
            We will guide you through the next step.
          </p>
        </section>

        <section className="policy-section" id="privacy">
          <h2>Privacy</h2>
          <p>
            Divaé will collect only what is needed to fulfil an order, answer a message, or send a
            letter you asked to receive.
          </p>
          <p>[Legal entity name — to be confirmed]</p>
          <p>[Registered address — to be confirmed]</p>
          <p>[Data controller contact — to be confirmed]</p>
          <p>
            Payment details will be handled by a secure checkout provider. [Payment provider — to
            be added]. We will not store full card numbers on this site.
          </p>
          <p>
            You may ask to see, update or delete your details by writing to{' '}
            <span className="placeholder">[Contact email]</span>.
          </p>
        </section>

        <section className="policy-section" id="terms">
          <h2>Terms</h2>
          <p>
            By using divaé.store, you agree to these terms once they are published in full.
          </p>
          <p>[Terms of sale — to be confirmed]</p>
          <p>[Governing law — to be confirmed]</p>
          <p>
            Product names, prices, shades and descriptions on this site are placeholders until the
            collection is confirmed.
          </p>
        </section>
      </div>
    </div>
  )
}
