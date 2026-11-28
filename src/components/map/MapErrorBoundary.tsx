import { Component, type ReactNode } from "react";

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
}

export class MapErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex h-full w-full items-center justify-center bg-[var(--bg-canvas)] p-6 text-center">
          <div className="editorial-panel max-w-md rounded-xl p-5">
            <h2 className="font-serif-editorial text-lg font-semibold text-[var(--text-primary)]">
              Interactive Map Unavailable
            </h2>
            <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
              WebGL hardware acceleration appears disabled or unsupported in this browser tab.
              Briefs, data comparison tables, and search remain accessible above.
            </p>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
