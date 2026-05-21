import React from 'react'

const PIPELINE = [
  { id: 1, shortName: 'Vision',     accent: '#F2D9E0' },
  { id: 2, shortName: 'Spec',       accent: '#DDD9F5' },
  { id: 3, shortName: 'Build Plan', accent: '#D4EDE3' },
  { id: 4, shortName: 'Linear',     accent: '#F5E8D0' },
  { id: 5, shortName: 'Handoff',    accent: '#D5E8F5' },
  { id: 6, shortName: 'Execute',    accent: '#F5DDD4' },
]

export default function Header({ activePhase }) {
  const scrollToPhase = (id) => {
    const el = document.getElementById(`phase-${id}`)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <header className="w-full bg-[#F7F5F2] border-b border-[#E2DDD8]">
      <div className="max-w-4xl mx-auto px-6 pt-5 pb-4">
        <h1 className="font-serif text-2xl text-[#2C2A27] mb-4">AI Project Guide</h1>

        <nav className="flex items-center overflow-x-auto pb-1" aria-label="Project phases">
          {PIPELINE.map((phase, idx) => {
            const isActive = activePhase === phase.id
            return (
              <React.Fragment key={phase.id}>
                <button
                  onClick={() => scrollToPhase(phase.id)}
                  className="flex flex-col items-center gap-1 flex-shrink-0 px-1"
                  aria-current={isActive ? 'step' : undefined}
                >
                  <span
                    className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-semibold border transition-colors"
                    style={{
                      backgroundColor: isActive ? phase.accent : 'transparent',
                      borderColor: isActive ? phase.accent : '#E2DDD8',
                      color: '#2C2A27',
                    }}
                  >
                    {phase.id}
                  </span>
                  <span
                    className="text-xs whitespace-nowrap transition-colors"
                    style={{ color: isActive ? '#2C2A27' : '#7A7772' }}
                  >
                    {phase.shortName}
                  </span>
                </button>

                {idx < PIPELINE.length - 1 && (
                  <div
                    className="flex-shrink-0 mx-1 mb-4"
                    style={{ width: '20px', height: '1px', backgroundColor: '#E2DDD8' }}
                  />
                )}
              </React.Fragment>
            )
          })}
        </nav>
      </div>
    </header>
  )
}
