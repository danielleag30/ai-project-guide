import React, { useState, useEffect } from 'react'
import Header from './components/Header.jsx'
import FeatureBanner from './components/FeatureBanner.jsx'
import PhaseSection from './components/PhaseSection.jsx'
import Retrospective from './components/Retrospective.jsx'
import { phases } from './data/phases.js'

export default function App() {
  const [activePhase, setActivePhase] = useState(1)

  useEffect(() => {
    const onScroll = () => {
      let current = 1
      for (const phase of phases) {
        const el = document.getElementById(`phase-${phase.id}`)
        if (!el) continue
        const { top } = el.getBoundingClientRect()
        if (top <= window.innerHeight * 0.45) {
          current = phase.id
        }
      }
      setActivePhase(current)
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#F7F5F2' }}>
      <div className="sticky top-0 z-50">
        <Header activePhase={activePhase} />
        <FeatureBanner />
      </div>
      <main>
        {phases.map((phase) => (
          <PhaseSection key={phase.id} phase={phase} />
        ))}
        <Retrospective />
      </main>
    </div>
  )
}
