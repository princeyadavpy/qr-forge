import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useSearchParams } from 'react-router-dom';
import * as Icon from 'lucide-react';
import './styles/index.css';

import Controls from './components/Controls';
import QRCodePreview from './components/QRCodePreview';
import HistorySidebar from './components/HistorySidebar';
import { useQRCode } from './hooks/useQRCode';

function AppContent() {
  const [theme, setTheme] = useState('light');

  const {
    qrType, setQrType,
    qrData, setQrData,
    qrStyle, setQrStyle,
    getQRValue,
    updateUrl,
    history,
    saveToHistory,
    setHistory // used for onLoad from history
  } = useQRCode();

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  useEffect(() => {
    document.body.setAttribute('data-theme', theme);
  }, [theme]);

  // Load from history
  const loadFromHistory = (item) => {
    setQrType(item.type);
    setQrData(item.data);
    setQrStyle(item.style);
  };

  // Handle Generate
  const handleGenerate = () => {
    updateUrl();
    alert('QR Code generated! URL has been updated with your changes.');
  };

  // Handle Share (copy URL)
  const handleShare = () => {
    updateUrl(); // Sync state to URL first
    setTimeout(() => {
      // Wait for URL to update (a bit hacky but works for simple case without router hook complexity)
      const url = window.location.href;
      navigator.clipboard.writeText(url).then(() => {
        alert('Link copied to clipboard!');
      });
    }, 100);
  };

  return (
    <div className="layout">
      <Controls
        qrType={qrType} setQrType={setQrType}
        qrData={qrData} setQrData={setQrData}
        qrStyle={qrStyle} setQrStyle={setQrStyle}
        theme={theme} toggleTheme={toggleTheme}
        onGenerate={handleGenerate}
      />

      <main className="flex justify-center items-center p-6"
        style={{
          backgroundColor: 'var(--bg)',
          backgroundImage: 'radial-gradient(hsl(var(--border)) 1px, transparent 1px)',
          backgroundSize: '20px 20px'
        }}>
        <QRCodePreview
          value={getQRValue()}
          style={qrStyle}
          onShare={handleShare}
          onSave={saveToHistory}
        />
      </main>

      <HistorySidebar
        history={history}
        onLoad={loadFromHistory}
        clearHistory={() => { }}
      />
    </div>
  );
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;
