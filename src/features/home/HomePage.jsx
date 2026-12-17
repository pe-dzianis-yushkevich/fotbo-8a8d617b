import { useEffect, useState } from 'react'
import { list } from '../../services/api.js'
import Hero from './Hero.jsx'
import {
  NicheTicker,
  ServicesGrid,
  StatsRow,
  FeaturedCases,
  ProcessSteps,
  ReviewsSlider,
  LeadCtaSection,
} from './HomeSections.jsx'

// Route "/" — composes the sections of the first page. Header, <main> and the
// footer come from Layout; this file returns only its own blocks.
export default function HomePage() {
  const [services, setServices] = useState([])
  const [cases, setCases] = useState([])
  const [reviews, setReviews] = useState([])

  useEffect(() => {
    let alive = true

    Promise.all([list('services'), list('cases'), list('reviews')])
      .then(([serviceRows, caseRows, reviewRows]) => {
        if (!alive) return
        setServices(Array.isArray(serviceRows) ? serviceRows : [])
        setCases(Array.isArray(caseRows) ? caseRows : [])
        setReviews(Array.isArray(reviewRows) ? reviewRows : [])
      })
      .catch(() => {
        // The API is local; if it is momentarily unavailable the page still
        // renders the hero and the leaf-form CTA instead of crashing.
      })

    return () => {
      alive = false
    }
  }, [])

  return (
    <>
      <Hero />
      <NicheTicker />
      <ServicesGrid services={services} />
      <StatsRow />
      <FeaturedCases cases={cases} />
      <ProcessSteps />
      <ReviewsSlider reviews={reviews} />
      <LeadCtaSection />
    </>
  )
}
