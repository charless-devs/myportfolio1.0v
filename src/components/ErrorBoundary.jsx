import { Component } from 'react';

/**
 * Catches render/runtime errors so a broken section shows a friendly message
 * instead of a blank page.
 */
export default class ErrorBoundary extends Component {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    console.error('Portfolio error:', error, info);
  }

  handleReload = () => {
    window.location.reload();
  };

  handleReset = () => {
    this.setState({ hasError: false });
  };

  render() {
    if (!this.state.hasError) return this.props.children;

    return (
      <section className="error-boundary" role="alert">
        <h1>Something went wrong</h1>
        <p>
          The portfolio hit an unexpected error. Reloading usually fixes it.
        </p>
        <div className="error-boundary-actions">
          <button type="button" className="error-boundary-btn" onClick={this.handleReload}>
            Reload page
          </button>
          <button
            type="button"
            className="error-boundary-btn ghost"
            onClick={this.handleReset}
          >
            Try again
          </button>
        </div>
      </section>
    );
  }
}
