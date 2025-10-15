// @ts-nocheck
import React, { useState, useEffect } from 'react';
import '../App.css';

const App = () => {
  const [darkMode, setDarkMode] = useState(false);
  const [qrCode, setQrCode] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [showWelcome, setShowWelcome] = useState(false);

  useEffect(() => {
    // Détection du mode système au chargement
    const detectSystemTheme = () => {
      if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
        return true;
      }
      return false;
    };

    // Vérifier le localStorage pour une préférence utilisateur sauvegardée
    const savedTheme = localStorage.getItem('nobodysbot-theme');
    
    if (savedTheme) {
      setDarkMode(savedTheme === 'dark');
    } else {
      setDarkMode(detectSystemTheme());
    }

    // Simulation d'un code QR
    const simulatedQR = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjMTI4QzdGNiIvPjx0ZXh0IHg9IjUwJSIgeT0iNTAlIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTgiIGZpbGw9IndoaXRlIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBkeT0iLjNlbSI+Tm9ib2R5J3MgQm90PC90ZXh0Pjwvc3ZnPg==';
    setQrCode(simulatedQR);

    // Animation de progression moderne
    const progressInterval = setInterval(() => {
      setLoadingProgress(prev => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          setTimeout(() => setIsLoading(false), 500);
          return 100;
        }
        const increment = Math.random() * 10 + 5;
        return Math.min(prev + increment, 100);
      });
    }, 150);

    return () => clearInterval(progressInterval);
  }, []);

  // Écouter les changements de mode système en temps réel
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    
    const handleSystemThemeChange = (e) => {
      const hasManualOverride = localStorage.getItem('nobodysbot-theme');
      if (!hasManualOverride) {
        setDarkMode(e.matches);
      }
    };

    mediaQuery.addEventListener('change', handleSystemThemeChange);
    
    return () => {
      mediaQuery.removeEventListener('change', handleSystemThemeChange);
    };
  }, []);

  // Simulation du scan du QR code
  const simulateQRScan = () => {
    // Ajouter une classe pour l'animation de scan réussi
    const qrContainer = document.querySelector('.qr-container');
    if (qrContainer) {
      qrContainer.classList.add('scan-success');
      
      // Après l'animation, afficher l'écran de bienvenue
      setTimeout(() => {
        setIsAuthenticated(true);
        setShowWelcome(true);
      }, 1500);
    }
  };

  const toggleDarkMode = () => {
    const newDarkMode = !darkMode;
    setDarkMode(newDarkMode);
    localStorage.setItem('nobodysbot-theme', newDarkMode ? 'dark' : 'light');
  };

  // Page de chargement moderne
  if (isLoading) {
    return (
      <div className={`modern-loading-screen ${darkMode ? 'dark-mode' : 'light-mode'}`}>
        <div className="modern-loading-content">
          <div className="logo-halo-container">
            <div className="halo-effect"></div>
            <div className="logo-pulse">
              <img 
                src={darkMode ? "src/assets/botLogo-dark.png" : "src/assets/botLogo-light.png"} 
                alt="Nobody's Bot" 
                className="modern-logo"
              />
            </div>
          </div>

          <div className="modern-progress-container">
            <div className="progress-info">
              <span className="progress-text">Chargement...</span>
              <span className="progress-percent">{Math.round(loadingProgress)}%</span>
            </div>
            <div className="modern-progress-bar">
              <div 
                className="modern-progress-fill" 
                style={{ width: `${loadingProgress}%` }}
              >
                <div className="progress-glow"></div>
              </div>
            </div>
          </div>

          <div className="status-indicators">
            <div className={`status-item ${loadingProgress > 25 ? 'active' : ''}`}>
              <div className="status-dot"></div>
              <span>Initialisation</span>
            </div>
            <div className={`status-item ${loadingProgress > 50 ? 'active' : ''}`}>
              <div className="status-dot"></div>
              <span>Connexion</span>
            </div>
            <div className={`status-item ${loadingProgress > 75 ? 'active' : ''}`}>
              <div className="status-dot"></div>
              <span>Prêt</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Écran de bienvenue après authentification
  if (isAuthenticated && showWelcome) {
    return (
      <div className={`welcome-screen ${darkMode ? 'dark-mode' : 'light-mode'}`}>
        <div className="welcome-container">
          <div className="welcome-logo">
            <div className="welcome-logo-animation">
              <img 
                src={darkMode ? "src/assets/botLogo-dark.png" : "src/assets/botLogo-light.png"} 
                alt="Nobody's Bot" 
              />
            </div>
          </div>
          
          <div className="welcome-content">
            <h1 className="welcome-title">
              <span className="welcome-text">Bienvenue sur</span>
              <span className="app-name">Nobody's Bot</span>
            </h1>
            
            <div className="welcome-message">
              <p>Votre compte a été authentifié avec succès</p>
              <div className="welcome-status">
                <div className="status-check">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                    <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z" fill="currentColor"/>
                  </svg>
                  <span>Connexion sécurisée établie</span>
                </div>
                <div className="status-check">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                    <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z" fill="currentColor"/>
                  </svg>
                  <span>Session chiffrée activée</span>
                </div>
              </div>
            </div>

            <button 
              className="continue-button"
              onClick={() => setShowWelcome(false)}
            >
              Commencer à utiliser Nobody's Bot
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path d="M10 17l5-5-5-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Page principale de scan QR
  return (
    <div className={`app ${darkMode ? 'dark-mode' : 'light-mode'}`}>
      <div className="container">
        <header className="header">
          <div className="logo-section">
            <div className="logo">
              {darkMode ? (
                <img src="src/assets/botLogo-dark.png" alt="Nobody's Bot" />
              ) : (
                <img src="src/assets/botLogo-light.png" alt="Nobody's Bot" />
              )}
            </div>
          </div>
          <button className="theme-toggle" onClick={toggleDarkMode}>
            {darkMode ? (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path d="M12 17C14.7614 17 17 14.7614 17 12C17 9.23858 14.7614 7 12 7C9.23858 7 7 9.23858 7 12C7 14.7614 9.23858 17 12 17Z" fill="currentColor"/>
                <path d="M12 1V3" stroke="currentColor" strokeWidth="2"/>
                <path d="M12 21V23" stroke="currentColor" strokeWidth="2"/>
                <path d="M4.22 4.22L5.64 5.64" stroke="currentColor" strokeWidth="2"/>
                <path d="M18.36 18.36L19.78 19.78" stroke="currentColor" strokeWidth="2"/>
                <path d="M1 12H3" stroke="currentColor" strokeWidth="2"/>
                <path d="M21 12H23" stroke="currentColor" strokeWidth="2"/>
                <path d="M4.22 19.78L5.64 18.36" stroke="currentColor" strokeWidth="2"/>
                <path d="M18.36 5.64L19.78 4.22" stroke="currentColor" strokeWidth="2"/>
              </svg>
            ) : (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path d="M21 12.79C20.8427 14.4922 20.2039 16.1144 19.1582 17.4668C18.1126 18.8192 16.7035 19.8458 15.0957 20.4265C13.4879 21.0073 11.748 21.1181 10.0795 20.7461C8.41104 20.3741 6.88299 19.5345 5.67422 18.3258C4.46545 17.117 3.62593 15.589 3.2539 13.9205C2.88187 12.252 2.9927 10.5121 3.57345 8.9043C4.1542 7.29651 5.18085 5.88737 6.53323 4.84175C7.88562 3.79614 9.50782 3.15731 11.21 3C10.2134 4.34827 9.73385 6.00945 9.85849 7.68141C9.98314 9.35338 10.7039 10.9251 11.8894 12.1106C13.0749 13.2961 14.6466 14.0169 16.3186 14.1415C17.9906 14.2662 19.6517 13.7866 21 12.79Z" fill="currentColor"/>
              </svg>
            )}
          </button>
        </header>

        <main className="main-content">
          <div className="qr-section">
            <div className="qr-container" onClick={simulateQRScan}>
              <img src={qrCode} alt="QR Code" className="qr-code" />
              <div className="qr-overlay">
                <div className="scan-animation"></div>
              </div>
              <div className="scan-instruction">
                <p>Cliquez pour simuler le scan du QR code</p>
              </div>
            </div>
            
            <div className="instructions">
              <h2>Connectez-vous à Nobody's Bot</h2>
              <ol className="steps">
                <li className="step">
                  <span className="step-icon">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                      <path d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2Z" fill="currentColor"/>
                      <path d="M12 17C11.45 17 11 16.55 11 16V12C11 11.45 11.45 11 12 11C12.55 11 13 11.45 13 12V16C13 16.55 12.55 17 12 17Z" fill="white"/>
                      <path d="M12 9C11.45 9 11 8.55 11 8C11 7.45 11.45 7 12 7C12.55 7 13 7.45 13 8C13 8.55 12.55 9 12 9Z" fill="white"/>
                    </svg>
                  </span>
                  Ouvrez WhatsApp sur votre téléphone
                </li>
                <li className="step">
                  <span className="step-icon">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                      <path d="M19 3H5C3.9 3 3 3.9 3 5V19C3 20.1 3.9 21 5 21H19C20.1 21 21 20.1 21 19V5C21 3.9 20.1 3 19 3Z" fill="currentColor"/>
                      <path d="M12 18C15.31 18 18 15.31 18 12C18 8.69 15.31 6 12 6C8.69 6 6 8.69 6 12C6 15.31 8.69 18 12 18Z" fill="white"/>
                    </svg>
                  </span>
                  Appuyez sur Menu et sélectionnez WhatsApp Web
                </li>
                <li className="step">
                  <span className="step-icon">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                      <path d="M12 2C13.1 2 14 2.9 14 4C14 5.1 13.1 6 12 6C10.9 6 10 5.1 10 4C10 2.9 10.9 2 12 2Z" fill="currentColor"/>
                      <path d="M12 18C13.1 18 14 18.9 14 20C14 21.1 13.1 22 12 22C10.9 22 10 21.1 10 20C10 18.9 10.9 18 12 18Z" fill="currentColor"/>
                      <path d="M12 10C13.1 10 14 10.9 14 12C14 13.1 13.1 14 12 14C10.9 14 10 13.1 10 12C10 10.9 10.9 10 12 10Z" fill="currentColor"/>
                    </svg>
                  </span>
                  Pointez votre téléphone vers cet écran pour scanner le code QR
                </li>
              </ol>
            </div>
          </div>
        </main>

        <footer className="footer">
          <div className="footer-content">
            <div className="security-info">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path d="M12 1L3 5V11C3 16.55 6.84 21.74 12 23C17.16 21.74 21 16.55 21 11V5L12 1Z" fill="currentColor"/>
                <path d="M16 10L11 15L8 12" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <span>Connexion sécurisée avec chiffrement de bout en bout</span>
            </div>
            <div className="help-link">
              <a href="#" className="help-text">Besoin d'aide pour vous connecter ?</a>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default App;