import { Component, type ReactNode } from "react";

interface Props {
  children: ReactNode;
  fallback: ReactNode;
}
interface State {
  failed: boolean;
}

/**
 * If WebGL is unavailable or the 3D scene throws, we quietly swap in a
 * CSS fallback instead of taking the whole page down with us.
 */
export class CanvasErrorBoundary extends Component<Props, State> {
  state: State = { failed: false };

  static getDerivedStateFromError(): State {
    return { failed: true };
  }

  componentDidCatch(error: unknown) {
    if (import.meta.env.DEV) console.warn("[FACET] 3D scene fell back:", error);
  }

  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}
