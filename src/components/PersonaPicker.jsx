import React, { useState } from 'react'
import { personas, PERSONA_REVIEW_PROMPT } from '../data/phases.js'
import PromptBlock from './PromptBlock.jsx'

export default function PersonaPicker({ accentColor }) {
  const [selected, setSelected] = useState([])
  const [showMaxWarning, setShowMaxWarning] = useState(false)

  const toggle = (persona) => {
    if (selected.includes(persona)) {
      setSelected((prev) => prev.filter((p) => p !== persona))
      setShowMaxWarning(false)
    } else if (selected.length >= 3) {
      setShowMaxWarning(true)
      setTimeout(() => setShowMaxWarning(false), 2000)
    } else {
      setSelected((prev) => [...prev, persona])
    }
  }

  return (
    <div className="space-y-4">
      <div>
        <div className="flex flex-wrap gap-2">
          {personas.map((persona) => {
            const isSelected = selected.includes(persona)
            return (
              <button
                key={persona}
                onClick={() => toggle(persona)}
                className="px-3 py-1.5 rounded-full text-xs border transition-colors"
                style={{
                  backgroundColor: isSelected ? accentColor : 'transparent',
                  borderColor: isSelected ? accentColor : '#E2DDD8',
                  color: '#2C2A27',
                }}
              >
                {persona}
              </button>
            )
          })}
        </div>
        {showMaxWarning && (
          <p className="mt-2 text-xs text-[#7A7772]">Max 3 personas selected.</p>
        )}
      </div>
      <PromptBlock label="Persona review prompt" text={PERSONA_REVIEW_PROMPT} />
    </div>
  )
}
