import React, { Component } from "react";

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = {
      hasError: false,
      error: null,
      errorInfo: null,
      showDetails: false,
    };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    this.setState({ errorInfo });
    console.error("Kubik App ErrorBoundary caught an error:", error, errorInfo);
  }

  handleReset = () => {
    this.setState({
      hasError: false,
      error: null,
      errorInfo: null,
      showDetails: false,
    });
    window.location.href = "/";
  };

  handleReload = () => {
    window.location.reload();
  };

  copyStackTrace = () => {
    const logData = `Kubik Crash Report:\nError: ${this.state.error?.toString()}\nStack: ${this.state.errorInfo?.componentStack}`;
    navigator.clipboard.writeText(logData);
    alert("Diagnostic crash log copied to clipboard!");
  };

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback;
      }

      return (
        <div className="day-error min-h-screen w-full bg-[#07090E] text-white flex items-center justify-center p-4 sm:p-6 font-sans relative overflow-hidden">
          {/* Ambient Background Gradient Glows */}
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-red-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-10 right-10 w-72 h-72 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 max-w-lg w-full bg-[#0E131F]/90 border border-zinc-800/90 rounded-3xl p-6 sm:p-8 backdrop-blur-2xl shadow-2xl space-y-6 text-center">
            {/* Warning Icon Badge */}
            <div className="w-16 h-16 rounded-2xl bg-red-500/15 border border-red-500/30 text-red-400 mx-auto flex items-center justify-center text-3xl shadow-lg shadow-red-500/10">
              <i className="ri-error-warning-fill"></i>
            </div>

            {/* Error Message */}
            <div className="space-y-2">
              <span className="text-[11px] font-extrabold uppercase tracking-widest px-3 py-1 rounded-full bg-red-500/10 text-red-400 border border-red-500/20">
                Application Exception
              </span>
              <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-white">
                Something went wrong
              </h1>
              <p className="text-xs sm:text-sm text-zinc-400 font-medium leading-relaxed max-w-sm mx-auto">
                An unexpected error occurred in this view. Don't worry, your
                trip data and session remain protected.
              </p>
            </div>

            {/* Action Buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <button
                onClick={this.handleReload}
                className="w-full py-3.5 px-4 rounded-2xl font-extrabold text-xs sm:text-sm text-black bg-amber-400 hover:bg-amber-300 shadow-lg shadow-amber-400/20 transition-all cursor-pointer flex items-center justify-center space-x-2 active:scale-95"
              >
                <i className="ri-[#090a0c] ri-refresh-line text-base font-bold"></i>
                <span>Reload Page</span>
              </button>

              <button
                onClick={this.handleReset}
                className="w-full py-3.5 px-4 rounded-2xl font-bold text-xs sm:text-sm text-zinc-300 bg-zinc-800 hover:bg-zinc-700 border border-zinc-700/60 transition-all cursor-pointer flex items-center justify-center space-x-2 active:scale-95"
              >
                <i className="ri-home-4-line text-base"></i>
                <span>Go to Home</span>
              </button>
            </div>

            {/* Developer Diagnostic Details Accordion */}
            <div className="pt-3 border-t border-zinc-800/80 text-left">
              <div className="flex items-center justify-between">
                <button
                  type="button"
                  onClick={() =>
                    this.setState({ showDetails: !this.state.showDetails })
                  }
                  className="text-[11px] font-bold text-zinc-400 hover:text-amber-400 transition-colors flex items-center space-x-1.5 cursor-pointer"
                >
                  <i
                    className={`ri-arrow-right-s-line text-sm transition-transform ${this.state.showDetails ? "rotate-90" : ""}`}
                  ></i>
                  <span>
                    {this.state.showDetails
                      ? "Hide Technical Details"
                      : "Show Technical Details"}
                  </span>
                </button>

                {this.state.showDetails && (
                  <button
                    type="button"
                    onClick={this.copyStackTrace}
                    className="text-[10px] font-bold text-amber-400 hover:underline flex items-center space-x-1"
                  >
                    <i className="ri-file-copy-line text-xs"></i>
                    <span>Copy Log</span>
                  </button>
                )}
              </div>

              {this.state.showDetails && (
                <div className="mt-3 p-3 rounded-2xl bg-zinc-950/90 border border-zinc-800 text-[11px] font-mono text-red-400 overflow-x-auto max-h-48 space-y-2 no-scrollbar">
                  <p className="font-bold">{this.state.error?.toString()}</p>
                  <pre className="text-[10px] text-zinc-500 whitespace-pre-wrap leading-normal">
                    {this.state.errorInfo?.componentStack}
                  </pre>
                </div>
              )}
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
