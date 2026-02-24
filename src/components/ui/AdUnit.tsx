'use client'

import { useEffect, useRef } from 'react'

interface AdUnitProps {
  slotId: string
  format?: 'auto' | 'fluid' | 'rectangle'
  className?: string
  style?: React.CSSProperties
}

declare global {
  interface Window {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    adsbygoogle: any[]
  }
}

export default function AdUnit({
  slotId,
  format = 'auto',
  className = '',
  style = { display: 'block' },
}: AdUnitProps) {
  const adRef = useRef<HTMLModElement>(null)

  useEffect(() => {
    // 开发环境不执行广告脚本加载，避免报错
    if (process.env.NODE_ENV === 'development') return

    try {
      if (typeof window !== 'undefined') {
        ;(window.adsbygoogle = window.adsbygoogle || []).push({})
      }
    } catch (err) {
      console.error('AdSense error:', err)
    }
  }, [])

  // 开发环境显示占位符，方便调试布局
  if (process.env.NODE_ENV === 'development') {
    return (
      <div
        className={`ad-container my-4 flex items-center justify-center bg-gray-100 border-2 border-dashed border-gray-300 text-gray-400 font-medium ${className}`}
        style={{ ...style, minHeight: '100px', width: '100%' }}
      >
        ADVERTISEMENT (Slot: {slotId})
        <br />
        <span className="text-xs ml-2">ID: {process.env.NEXT_PUBLIC_ADSENSE_ID || 'Not Set'}</span>
      </div>
    )
  }

  return (
    <div className={`ad-container my-4 ${className}`}>
      <ins
        className="adsbygoogle"
        style={style}
        data-ad-client={process.env.NEXT_PUBLIC_ADSENSE_ID || 'ca-pub-XXXXXXXXXXXXXXXX'} // Replace with env var
        data-ad-slot={slotId}
        data-ad-format={format}
        data-full-width-responsive="true"
        ref={adRef}
      />
    </div>
  )
}
