import React, { useState } from 'react'

const LIGHTS = [
  { key: 'green',  label: 'GREEN',  bg: '#D4EDE3', color: '#1E5C3A' },
  { key: 'yellow', label: 'YELLOW', bg: '#F5E8D0', color: '#7A5A1E' },
  { key: 'red',    label: 'RED',    bg: '#F2D9E0', color: '#8C2F3F' },
]

export default function TrafficLight() {
  const [active, setActive] = useState(null)

  return (
    <div className="flex gap-2">
      {LIGHTS.map((light) => {
        const isActive = active === light.key
        const isDimmed = active && !isActive
        return (
          <button
            key={light.key}
            onClick={() => setActive(isActive ? null : light.key)}
            className="px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide border transition-all"
            style={{
              backgroundColor: isActive ? light.bg : 'transparent',
              borderColor: light.bg,
              color: isActive ? light.color : '#7A7772',
              opacity: isDimmed ? 0.35 : 1,
            }}
          >
            {light.label}
          </button>
        )
      })}
    </div>
  )
}
