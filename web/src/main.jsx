import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import './styles/theme.css';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { error: null };
  }

  static getDerivedStateFromError(error) {
    return { error };
  }

  componentDidCatch(error) {
    console.error('RosePanel UI error:', error);
  }

  render() {
    if (this.state.error) {
      return (
        <div className="app-shell">
          <div className="card empty-state">
            <div style={{ fontSize: 28, marginBottom: 8 }}>🥀</div>
            <div style={{ fontWeight: 700, color: 'var(--text)' }}>页面渲染遇到了一点小问题</div>
            <div style={{ marginTop: 6, fontSize: 12.5, color: 'var(--text-secondary)' }}>
              {this.state.error?.message || '未知界面异常'}
            </div>
            <button
              type="button"
              className="btn btn-primary btn-sm"
              style={{ marginTop: 14 }}
              onClick={() => window.location.reload()}
            >
              重新加载面板
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  </React.StrictMode>
);
