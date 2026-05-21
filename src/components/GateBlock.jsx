import React from 'react'
import { CheckCircle, AlertTriangle } from 'lucide-react'

export default function GateBlock({ color, text }) {
  const isAmber = color === 'amber'
  const bg = isAmber ? '#F5E8D0' : '#D4EDE3'
  const iconColor = isAmber ? '#7A5A1E' : '#1E5C3A'
  const labelColor = isAmber ? '#7A5A1E' : '#1E5C3A'
  const Icon = isAmber ? AlertTriangle : CheckCircle

  return (
    <div
      className="flex items-start gap-3 rounded-lg px-4 py-3.5"
      style={{ backgroundColor: bg }}
    >
      <Icon size={16} className="flex-shrink-0 mt-0.5" style={{ color: iconColor }} />
      <div>
        <span
          className="block text-xs font-semibold uppercase tracking-wider mb-1"
          style={{ color: labelColor }}
        >
          Exit Gate
        </span>
        <p className="text-sm text-[#2C2A27] leading-relaxed">{text}</p>
      </div>
    </div>
  )
}
