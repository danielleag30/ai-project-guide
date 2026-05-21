import React from 'react'

export default function FeatureBanner() {
  return (
    <div className="w-full border-b border-[#E2DDD8]" style={{ backgroundColor: '#F2D9E0' }}>
      <div className="max-w-4xl mx-auto px-6 py-3 flex flex-wrap items-center gap-x-3 gap-y-2">
        <span className="text-sm font-semibold text-[#2C2A27]">Mid-project feature rule:</span>
        <span className="text-sm text-[#2C2A27]">New features arriving during execution →</span>
        <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium border border-[#E2DDD8] bg-white text-[#2C2A27]">
          Minor → roadmap
        </span>
        <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium border border-[#E2DDD8] bg-white text-[#2C2A27]">
          Major → full re-audit
        </span>
      </div>
    </div>
  )
}
