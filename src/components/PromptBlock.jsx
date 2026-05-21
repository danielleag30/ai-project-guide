import React, { useState } from 'react'
import { Copy, Check } from 'lucide-react'

export default function PromptBlock({ label, text }) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    await navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 1500)
  }

  return (
    <div className="border border-[#E2DDD8] rounded-lg overflow-hidden">
      <div className="flex items-center justify-between px-4 py-2.5 border-b border-[#E2DDD8]" style={{ backgroundColor: '#F7F5F2' }}>
        <span className="text-xs font-semibold uppercase tracking-wider text-[#7A7772]">{label}</span>
        <button
          onClick={handleCopy}
          className="flex items-center gap-1.5 text-xs text-[#7A7772] hover:text-[#2C2A27] transition-colors"
        >
          {copied ? <Check size={13} /> : <Copy size={13} />}
          <span>{copied ? 'Copied' : 'Copy'}</span>
        </button>
      </div>
      <div className="px-4 py-4 bg-white">
        <p className="text-sm text-[#2C2A27] leading-relaxed whitespace-pre-wrap">{text}</p>
      </div>
    </div>
  )
}
