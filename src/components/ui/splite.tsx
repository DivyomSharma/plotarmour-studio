'use client'

import { Component, Suspense, lazy, type ReactNode } from 'react'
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

export function SplineScene({ scene, className }: SplineSceneProps) {
  return (
    <SceneBoundary>
      <Suspense
        fallback={
          <div className="w-full h-full flex items-center justify-center">
            <span className="loader"></span>
          </div>
        }
      >
        <Spline
          scene={scene}
          className={className}
        />
      </Suspense>
    </SceneBoundary>
  )
}
