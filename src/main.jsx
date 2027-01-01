import { Component, StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';

class RootErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { error: null };
  }

  static getDerivedStateFromError(error) {
    return { error };
  }

  componentDidCatch(error, info) {
    console.error('RootErrorBoundary caught:', error, info);
  }

  render() {
    if (this.state.error) {
      return (
        <div
          style={{
            minHeight: '100vh',
            backgroundColor: '#050507',
            color: '#F2EFE9',
            padding: '2rem',
            fontFamily: 'monospace',
          }}
        >
          <h1 style={{ color: '#FF2A2A', fontSize: '1.25rem', marginBottom: '1rem' }}>
            Runtime Render Error
          </h1>
          <pre style={{ whiteSpace: 'pre-wrap', fontSize: '0.85rem', color: '#F2EFE9' }}>
            {this.state.error?.stack || this.state.error?.message || String(this.state.error)}
          </pre>
        </div>
      );
    }
    return this.props.children;
  }
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RootErrorBoundary>
      <App />
    </RootErrorBoundary>
  </StrictMode>
);
