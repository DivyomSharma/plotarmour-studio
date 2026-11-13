'use client'

import { Component, Suspense, lazy, useEffect, useRef, type ReactNode } from 'react'
import type { Application } from '@splinetool/runtime'
const Spline = lazy(() => import('@splinetool/react-spline'))

interface SplineSceneProps {
  scene: string
  className?: string
}

/**
 * react-spline rethrows a failed scene fetch into React's render path, which
 * unmounts the whole page (blank homepage for ad-blockers, offline users and
 * crawlers that skip the Spline CDN). Contain it: the page keeps its content
 * and only the 3D canvas is omitted.
 */
class SceneBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  render() {
    return this.state.failed ? null : this.props.children
  }
}

/**
 * Spline renders WebGL every frame for as long as it exists. Stop the render
 * loop while the scene is scrolled out of view or the tab is hidden, so the
 * rest of the page scrolls on a free GPU.
 */
export function SplineScene({ scene, className }: SplineSceneProps) {
  const wrapRef = useRef<HTMLDivElement>(null)
  const appRef = useRef<Application | null>(null)
  const visibleRef = useRef(true)

  const sync = () => {
    const app = appRef.current
    if (!app) return
    if (visibleRef.current && document.visibilityState === 'visible') app.play()
    else app.stop()
  }

  useEffect(() => {
    const el = wrapRef.current
    if (!el) return
    const io = new IntersectionObserver(([entry]) => {
      visibleRef.current = entry.isIntersecting
      sync()
    })
    io.observe(el)
    document.addEventListener('visibilitychange', sync)
    return () => {
      io.disconnect()
      document.removeEventListener('visibilitychange', sync)
    }
  }, [])

  return (
    <div ref={wrapRef} className={className}>
      <SceneBoundary>
        <Suspense fallback={null}>
          <Spline
            scene={scene}
            className="h-full w-full"
            onLoad={(app) => {
              appRef.current = app
              sync()
            }}
          />
        </Suspense>
      </SceneBoundary>
    </div>
  )
}
