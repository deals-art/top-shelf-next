import type { Metadata } from 'next'
import styles from '../seller-pages.module.css'

const title = 'Sell Vacant Land in Tampa Bay'
const description = 'Sell vacant land in Tampa Bay. Tell Top Shelf Acquisitions about your lot or parcel and request a cash offer.'
export const metadata: Metadata = { title, description, alternates: { canonical: '/sell-land-tampa' }, openGraph: { title: `${title} | Top Shelf Acquisitions`, description, url: '/sell-land-tampa', siteName: 'Top Shelf Acquisitions', images: [{ url: '/icon.png', width: 512, height: 512, alt: 'Top Shelf Acquisitions' }], locale: 'en_US', type: 'website' }, twitter: { card: 'summary', title: `${title} | Top Shelf Acquisitions`, description, images: ['/icon.png'] } }

export default function LandPage() {
  return (
    <main className={styles.page}>
      <header className={styles.topbar}>
        <div className={styles.topbarInner}>
          <a href="/" className={styles.logo} aria-label="Top Shelf Acquisitions home">
            <img src="/logo-script.png" alt="Top Shelf Acquisitions" width={378} height={115} />
          </a>
          <nav className={styles.topNav} aria-label="Page">
            <a href="/" className={styles.topLink}>Home</a>
            <a href="/#contact" className={styles.topCta}>Contact</a>
          </nav>
        </div>
      </header>

      <article className={styles.article}>
        <header className={styles.header}>
          <p className={styles.eyebrow}>Tampa Bay</p>
          <h1 className={styles.title}>Sell Vacant Land in Tampa Bay</h1>
          <p className={styles.lead}>Top Shelf Acquisitions seeks vacant and underutilized land across Tampa Bay, from infill lots to larger parcels with development or resale potential.</p>
        </header>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Land we consider</h2>
          <p>We look at infill residential lots, buildable parcels, overgrown or unused land, and rural and suburban tracts. Tell us about the parcel so we can review its details.</p>
        </section>
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Information that can help</h2>
          <p>Share the location or parcel number, approximate size, road access, and any zoning or utility information you know. A survey can also help if you have one; it is fine to start with the details available to you.</p>
        </section>
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>How the process works</h2>
          <p>Contact us with the basic details. We review the property and may make a cash offer. There is no obligation to accept; compare the offer, timeline and terms before deciding.</p>
        </section>

        <div className={styles.cta}>
          <a href="/#contact" className={styles.ctaPrimary}>Tell us about your land →</a>
          <a href="/" className={styles.ctaSecondary}>← Back to home</a>
        </div>
      </article>
    </main>
  )
}
