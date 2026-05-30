'use client'

import { useEffect, useState } from 'react'

const STORAGE_KEY = 'zoomie-recently-viewed'

export function useRecentlyViewed(handle?: string) {
  const [handles, setHandles] = useState<string[]>([])

  useEffect(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    const parsed = stored ? (JSON.parse(stored) as string[]) : []
    const next = handle ? [handle, ...parsed.filter((item) => item !== handle)].slice(0, 8) : parsed

    setHandles(next)
    if (handle) window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
  }, [handle])

  return handles
}
