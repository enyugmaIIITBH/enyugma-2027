import { Component, type ReactNode } from "react"

interface SceneBoundaryProps {
  children: ReactNode
  fallback: ReactNode
  onFail: () => void
}

/**
 * Some browsers, and most search crawlers, cannot draw 3D. Without this the
 * error takes the whole site down with it and leaves a blank page.
 */
export class SceneBoundary extends Component<
  SceneBoundaryProps,
  { failed: boolean }
> {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  componentDidCatch() {
    this.props.onFail()
  }

  render() {
    return this.state.failed ? this.props.fallback : this.props.children
  }
}
