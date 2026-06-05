import React from 'react';

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, info) {
    // eslint-disable-next-line no-console
    console.error('ErrorBoundary caught:', error, info);
  }

  handleReset = () => {
    this.setState({ hasError: false, error: null });
  };

  render() {
    if (this.state.hasError) {
      return (
        <div
          className="min-h-screen flex flex-col items-center justify-center text-center p-8"
          data-testid="error-boundary"
        >
          <h1 className="text-3xl font-bold text-red-700 font-serif mb-3">Something went wrong</h1>
          <p className="text-gray-600 mb-4 max-w-md">
            The page hit an unexpected error. You can try again or go back to the home page.
          </p>
          <pre className="text-xs text-gray-400 bg-gray-100 rounded p-2 max-w-md overflow-auto mb-4">
            {String(this.state.error?.message || this.state.error || '')}
          </pre>
          <div className="flex gap-3">
            <button
              onClick={this.handleReset}
              className="bg-blue-950 text-white px-5 py-2 rounded-xl font-semibold hover:bg-blue-800"
            >
              Try again
            </button>
            <a
              href="/home"
              className="bg-gray-200 text-gray-800 px-5 py-2 rounded-xl font-semibold hover:bg-gray-300"
            >
              Go home
            </a>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
