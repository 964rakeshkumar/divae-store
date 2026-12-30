import { storyImage } from '../data/site'

export default function Story() {
  return (
    <div className="page">
      <div className="wrap">
        <div className="page-split">
          <div className="split-image">
            <img src={storyImage} alt="A quiet beauty portrait" />
          </div>
          <div>
            <p className="eyebrow">Our Story</p>
            <h1>Why Divaé began</h1>
            <p className="lede">
              Divaé began with a wish to slow down. To treat beauty as a ritual, not a rush. To
              make getting ready feel like a moment of care.
            </p>
            <p className="lede">
              We are a new house. The first collection is still taking shape, and every piece will
              be introduced with the same care we hope you feel when you use it.
            </p>
          </div>
        </div>

        <div className="values">
          <article className="value-card">
            <p className="eyebrow">Warmth</p>
            <h3>A trusted friend</h3>
            <p>
              We speak plainly and kindly. Beauty should feel inviting, never loud.
            </p>
          </article>
          <article className="value-card">
            <p className="eyebrow">Grace</p>
            <h3>Your own light</h3>
            <p>
              Colour and care should sit softly. The aim is to feel like yourself, only more at ease.
            </p>
          </article>
          <article className="value-card">
            <p className="eyebrow">Honesty</p>
            <h3>Only what is true</h3>
            <p>
              We share what we know, and we wait to share what is not yet confirmed. No borrowed
              claims. No borrowed praise.
            </p>
          </article>
        </div>
      </div>
    </div>
  )
}
