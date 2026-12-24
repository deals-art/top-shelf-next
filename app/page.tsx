import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import ProofBar from '@/components/ProofBar'
import About from '@/components/About'
import WhatWeBuy from '@/components/WhatWeBuy'
import HowItWorks from '@/components/HowItWorks'
import BeforeAfter from '@/components/BeforeAfter'
import Portfolio from '@/components/Portfolio'
import ContactForm from '@/components/ContactForm'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'LocalBusiness', name: 'Top Shelf Acquisitions', url: 'https://www.topshelfacquisitions.com/', image: 'https://www.topshelfacquisitions.com/logo-script.png', telephone: '+1-239-910-7746', email: 'info@topshelfacquisitions.com', address: { '@type': 'PostalAddress', streetAddress: '921 N Central Ave #411', addressLocality: 'Tampa', addressRegion: 'FL', postalCode: '33602', addressCountry: 'US' }, areaServed: { '@type': 'Place', name: 'Tampa Bay, Florida' } }) }} />
      <Navbar />
      <Hero />
      <ProofBar />
      <BeforeAfter />
      <Portfolio />
      <About />
      <WhatWeBuy />
      <HowItWorks />
      <ContactForm />
      <Footer />
    </>
  )
}
