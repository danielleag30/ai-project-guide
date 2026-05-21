import React, { useState } from 'react'
import { ChevronDown, ChevronUp } from 'lucide-react'
import ChecklistBlock from './ChecklistBlock.jsx'
import PromptBlock from './PromptBlock.jsx'
import PersonaPicker from './PersonaPicker.jsx'
import TrafficLight from './TrafficLight.jsx'
import GateBlock from './GateBlock.jsx'

export default function PhaseSection({ phase }) {
  const [open, setOpen] = useState(false)

  const {
    id,
    name,
    accent,
    description,
    checklist,
    promptBlock,
    auditChecklist,
    perTaskAudit,
    personaPicker,
    trafficLight,
    gate,
  } = phase

  return (
    <section id={`phase-${id}`} className="border-b border-[#E2DDD8]">
      <button
        className="w-full text-left transition-colors hover:bg-[#F0EDE9]"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
      >
        <div className="max-w-4xl mx-auto px-6 py-5 flex items-start gap-4">
          <span
            className="mt-0.5 w-7 h-7 rounded-full flex-shrink-0 flex items-center justify-center text-sm font-semibold"
            style={{ backgroundColor: accent, color: '#2C2A27' }}
          >
            {id}
          </span>
          <div className="flex-1 min-w-0">
            <h2 className="font-serif text-xl text-[#2C2A27] leading-snug">
              Phase {id} — {name}
            </h2>
            <p className="text-sm text-[#7A7772] mt-1 leading-relaxed">{description}</p>
          </div>
          <span className="flex-shrink-0 mt-1 text-[#7A7772]">
            {open ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
          </span>
        </div>
      </button>

      {open && (
        <div className="max-w-4xl mx-auto px-6 pb-10 space-y-7">
          {checklist && (
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#7A7772] mb-3">
                Checklist
              </h3>
              <ChecklistBlock items={checklist} accentColor={accent} />
            </div>
          )}

          {promptBlock && (
            <PromptBlock label={promptBlock.label} text={promptBlock.text} />
          )}

          {auditChecklist && (
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#7A7772] mb-3">
                Audit Checklist
              </h3>
              <ChecklistBlock items={auditChecklist} accentColor={accent} />
            </div>
          )}

          {perTaskAudit && (
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#7A7772] mb-3">
                Per-Task Audit
              </h3>
              <ChecklistBlock items={perTaskAudit} accentColor={accent} />
            </div>
          )}

          {personaPicker && (
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#7A7772] mb-3">
                Persona Review — Select 2–3
              </h3>
              <PersonaPicker accentColor={accent} />
            </div>
          )}

          {trafficLight && (
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#7A7772] mb-3">
                Review Outcome
              </h3>
              <TrafficLight />
            </div>
          )}

          {gate && <GateBlock color={gate.color} text={gate.text} />}
        </div>
      )}
    </section>
  )
}
