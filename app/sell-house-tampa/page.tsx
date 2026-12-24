import type { Metadata } from 'next'
import styles from '../seller-pages.module.css'

const title = 'Sell a House in Tampa Bay'
const description = 'Sell a single-family home in Tampa Bay. Tell Top Shelf Acquisitions about your property and request a cash offer.'
export const metadata: Metadata = { title, description, alternates: { canonical: '/sell-house-tampa' }, openGraph: { title: `${title} | Top Shelf Acquisitions`, description, url: '/sell-house-tampa', siteName: 'Top Shelf Acquisitions', images: [{ url: '/icon.png', width: 512, height: 512, alt: 'Top Shelf Acquisitions' }], locale: 'en_US', type: 'website' }, twitter: { card: 'summary', title: `${title} | Top Shelf Acquisitions`, description, images: ['/icon.png'] } }

export default function HousePage() {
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
          <h1 className={styles.title}>Sell a House in Tampa Bay</h1>
          <p className={styles.lead}>Top Shelf Acquisitions buys single-family homes across Tampa Bay, including properties that need repairs or updating. Tell us about your property to request a cash offer.</p>
        </header>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Homes we consider</h2>
          <p>We look at dated or distressed homes, inherited properties and estate sales, pre-foreclosure situations, and off-market opportunities. Each property is evaluated on its own details.</p>
        </section>
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>How to get started</h2>
          <p>Share the property address, its condition and your preferred timeline through our contact form or by email. If you know of repairs or deferred maintenance, include those details too.</p>
          <p>We review the property and may make a cash offer. The existing process is no-obligation; you can decide whether an offer and its terms fit your needs.</p>
        </section>
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Before you decide</h2>
          <p>Compare the offer, timing and any costs with other options. Ask questions about terms and closing before choosing the approach that works for you.</p>
        </section>

        <div className={styles.cta}>
          <a href="/#contact" className={styles.ctaPrimary}>Tell us about your property →</a>
          <a href="/" className={styles.ctaSecondary}>← Back to home</a>
        </div>
      </article>
    </main>
  )
}
