import { contact } from '../data/site'

function isReady(value) {
  return Boolean(value) && !value.startsWith('[')
}

function SocialLink({ href, label, external = true, pendingTitle }) {
  const ready = isReady(href)

  return (
    <a
      className={ready ? undefined : 'placeholder'}
      href={ready ? href : '#'}
      aria-disabled={!ready}
      title={ready ? undefined : pendingTitle}
      onClick={(event) => {
        if (!ready) event.preventDefault()
      }}
      {...(ready && external ? { target: '_blank', rel: 'noreferrer' } : {})}
    >
      {label}
    </a>
  )
}

export default function ContactLinks() {
  const emailHref = isReady(contact.email) ? `mailto:${contact.email}` : ''

  return (
    <>
      <SocialLink
        href={emailHref}
        label={contact.email}
        external={false}
        pendingTitle="Contact email to be added"
      />
      <SocialLink
        href={contact.instagramUrl}
        label={contact.instagramHandle}
        pendingTitle="Instagram link to be added"
      />
      <SocialLink
        href={contact.whatsappUrl}
        label={contact.whatsappNumber}
        pendingTitle="WhatsApp link to be added"
      />
    </>
  )
}

export function ContactDetails() {
  const emailHref = isReady(contact.email) ? `mailto:${contact.email}` : ''

  return (
    <>
      <p>
        Email
        <br />
        <SocialLink
          href={emailHref}
          label={contact.email}
          external={false}
          pendingTitle="Contact email to be added"
        />
      </p>
      <p>
        Instagram
        <br />
        <SocialLink
          href={contact.instagramUrl}
          label={contact.instagramHandle}
          pendingTitle="Instagram link to be added"
        />
      </p>
      <p>
        WhatsApp
        <br />
        <SocialLink
          href={contact.whatsappUrl}
          label={contact.whatsappNumber}
          pendingTitle="WhatsApp link to be added"
        />
      </p>
    </>
  )
}
