import { Component, type ErrorInfo, type ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

/** Graceful runtime error recovery boundary for unexpected UI render failures. */
export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Uncaught UI error:', error, info);
  }

  render() {
    if (!this.state.hasError) {
      return this.props.children;
    }

    return (
      <main className="min-h-screen bg-[#F7F8E9] text-[#351C14] flex items-center justify-center px-6 py-16">
        <div className="max-w-[520px] text-center space-y-5">
          <h1 className="font-display-anton text-5xl sm:text-6xl text-[#0E4785]">
            SOMETHING MELTED
          </h1>
          <p className="text-base text-[#5F4336] leading-relaxed">
            An unexpected display error occurred. Reload the showcase to get back to Lyl Laban&apos;s fresh kitchen menu.
          </p>
          <button
            type="button"
            onClick={() => window.location.assign(import.meta.env.BASE_URL)}
            className="btn-liquid [--btn-liquid-bg:#351C14] [--btn-liquid-ink:#F7F8E9] inline-flex items-center justify-center rounded-full bg-[#1866B7] px-7 py-3 text-sm font-bold tracking-[0.04em] uppercase text-[#F7F8E9] cursor-pointer"
          >
            Reload Showcase
          </button>
        </div>
      </main>
    );
  }
}
