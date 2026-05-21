import React, { useState } from 'react'
import { retroQuestions } from '../data/phases.js'

export default function Retrospective() {
  const [answers, setAnswers] = useState({})

  return (
    <section className="border-t border-[#E2DDD8]">
      <div className="max-w-4xl mx-auto px-6 py-12">
        <h2 className="font-serif text-2xl text-[#2C2A27] mb-1">Retrospective</h2>
        <p className="text-sm text-[#7A7772] mb-8">After every project — reflect, record, improve.</p>
        <div className="space-y-6">
          {retroQuestions.map((question, i) => (
            <div key={i}>
              <label
                htmlFor={`retro-${i}`}
                className="block text-sm font-medium text-[#2C2A27] mb-2"
              >
                {question}
              </label>
              <textarea
                id={`retro-${i}`}
                rows={3}
                className="w-full border border-[#E2DDD8] rounded-lg px-4 py-3 text-sm text-[#2C2A27] bg-white resize-none focus:outline-none focus:border-[#7A7772] transition-colors placeholder:text-[#B8B4B0]"
                placeholder="Write your reflection here…"
                value={answers[i] || ''}
                onChange={(e) => setAnswers((prev) => ({ ...prev, [i]: e.target.value }))}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
