import { Component, ErrorInfo, ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  errorMessage: string;
}

class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  public state: ErrorBoundaryState = {
    hasError: false,
    errorMessage: '',
  };

  public static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      errorMessage: error.message || 'An unexpected rendering error occurred.',
    };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo): void {
    console.error('Application render error:', error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-canvas text-ink-primary flex flex-col items-center justify-center px-6 text-center">
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-accent mb-3">
            Render Recovery
          </span>
          <h1 className="font-display text-[1.45rem] lg:text-[2.25rem] font-semibold tracking-[-0.025em] mb-4">
            Something interrupted the display
          </h1>
          <p className="font-sans text-[14px] lg:text-[15px] text-ink-secondary max-w-md mb-6">
            {this.state.errorMessage}
          </p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="px-6 py-3 rounded-full bg-accent hover:bg-accent-hover text-[#F6F3EE] text-[13px] font-medium tracking-[0.01em] transition-all duration-200 active:scale-[0.98]"
          >
            Reload Application
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
