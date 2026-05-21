import React, { useState } from 'react'
import { Check } from 'lucide-react'

export default function ChecklistBlock({ items, accentColor }) {
  const [checked, setChecked] = useState({})

  const toggle = (i) => setChecked((prev) => ({ ...prev, [i]: !prev[i] }))

  return (
    <ul className="space-y-2.5">
      {items.map((item, i) => (
        <li
          key={i}
          className="flex items-start gap-3 cursor-pointer select-none group"
          onClick={() => toggle(i)}
        >
          <span
            className="mt-0.5 flex-shrink-0 w-5 h-5 rounded border flex items-center justify-center transition-colors"
            style={{
              backgroundColor: checked[i] ? accentColor : 'transparent',
              borderColor: checked[i] ? accentColor : '#E2DDD8',
            }}
          >
            {checked[i] && <Check size={11} strokeWidth={3} color="#2C2A27" />}
          </span>
          <span
            className="text-sm leading-relaxed transition-colors"
            style={{
              color: checked[i] ? '#7A7772' : '#2C2A27',
              textDecoration: checked[i] ? 'line-through' : 'none',
            }}
          >
            {item}
          </span>
        </li>
      ))}
    </ul>
  )
}
